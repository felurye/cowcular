import { NextResponse } from "next/server";
import { z } from "zod";
import { allMembersOfGroup, isActiveMember } from "@/lib/group-access";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSupabase } from "@/lib/supabase-server";

const createAccountSchema = z
  .object({
    title: z.string().min(1, "Título obrigatório").max(200),
    amount: z.number().nonnegative("Valor não pode ser negativo"),
    dueDate: z.string().optional().nullable(),
    categoryId: z.string().uuid().optional().nullable(),
    type: z.enum(["EXPENSE", "INCOME"]).optional().default("EXPENSE"),
    recurrence: z.enum(["ONCE", "RECURRING", "INSTALLMENT"]).optional().default("ONCE"),
    startWithZero: z.boolean().optional().default(false),
    totalInstallments: z.number().int().min(2).optional().nullable(),
    groupId: z.string().uuid("groupId inválido"),
    paidByMemberId: z.string().uuid("paidByMemberId inválido"),
    splits: z
      .array(
        z.object({
          memberId: z.string().uuid(),
          percentage: z.number().min(0).max(100),
        }),
      )
      .optional(),
  })
  .refine((d) => d.recurrence !== "INSTALLMENT" || !!d.totalInstallments, {
    message: "Número de parcelas obrigatório para conta parcelada",
  })
  .refine((d) => d.recurrence === "ONCE" || !!d.dueDate, {
    message: "Data de vencimento obrigatória para conta recorrente ou parcelada",
  });

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const groupId = searchParams.get("groupId");
  const status = searchParams.get("status");
  const pageParam = searchParams.get("page");
  const limitParam = searchParams.get("limit");
  const page = Math.max(1, parseInt(pageParam ?? "1", 10) || 1);
  const limit = Math.min(200, Math.max(1, parseInt(limitParam ?? "50", 10) || 50));
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const supabase = await getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  if (!groupId) return NextResponse.json({ error: "groupId obrigatório" }, { status: 400 });
  if (!(await isActiveMember(groupId, user.id)))
    return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

  let query = supabaseAdmin
    .from("accounts")
    .select(
      `id, title, amount::float8, currency, due_date, status, type, recurrence,
       total_installments, installment_number,
       category:categories(id, name, icon, color),
       paid_by:group_members!paid_by_member_id(id, user_id, external_name, user:profiles(id, username, name)),
       splits:account_splits(id, member_id, percentage, amount_due::float8, status,
         member:group_members(id, user_id, external_name, user:profiles(id, username, name)))`,
    )
    .eq("group_id", groupId)
    .order("due_date", { ascending: false })
    .range(from, to);

  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const supabase = await getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const raw = await request.json();
  const parsed = createAccountSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors[0].message }, { status: 400 });
  }
  const body = parsed.data;

  if (!(await isActiveMember(body.groupId, user.id)))
    return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

  const memberIds = [body.paidByMemberId, ...(body.splits ?? []).map((s) => s.memberId)];
  if (!(await allMembersOfGroup(body.groupId, memberIds))) {
    return NextResponse.json({ error: "Participante não pertence ao grupo" }, { status: 400 });
  }

  // Recorrente com "iniciar com valor zero" (M-02): nasce com amount 0,
  // aguardando o preenchimento do valor mês a mês
  const zeroStart = body.startWithZero && body.recurrence === "RECURRING";
  const amount = zeroStart ? 0 : body.amount;

  const { data: account, error: accountError } = await supabaseAdmin
    .from("accounts")
    .insert({
      title: body.title,
      amount,
      currency: "BRL",
      due_date: body.dueDate ?? null,
      category_id: body.categoryId ?? null,
      type: body.type ?? "EXPENSE",
      recurrence: body.recurrence ?? "ONCE",
      zero_start: zeroStart,
      total_installments: body.totalInstallments ?? null,
      installment_number: body.recurrence === "INSTALLMENT" ? 1 : null,
      status: "OPEN",
      group_id: body.groupId,
      paid_by_member_id: body.paidByMemberId,
    })
    .select()
    .single();

  if (accountError) return NextResponse.json({ error: accountError.message }, { status: 500 });

  // Repasses sugeridos (M-07): o repasse é atribuído ao mês do
  // vencimento da conta (como no reagendamento em recalcAccountTransfers
  // e na geração de ocorrências recorrentes), não ao mês de criação.
  const transferRef = body.dueDate ? new Date(body.dueDate) : new Date();
  const month = transferRef.getUTCMonth() + 1;
  const year = transferRef.getUTCFullYear();

  if (body.splits?.length) {
    const splitsToInsert = body.splits.map((s) => ({
      account_id: account.id,
      member_id: s.memberId,
      percentage: s.percentage,
      amount_due: (amount * s.percentage) / 100,
      status: "PENDING",
    }));
    await supabaseAdmin.from("account_splits").insert(splitsToInsert);

    for (const s of body.splits) {
      if (s.memberId === body.paidByMemberId) continue;
      const amountDue = (amount * s.percentage) / 100;
      if (amountDue <= 0) continue;

      await supabaseAdmin.from("transfers").insert({
        from_member_id: s.memberId,
        to_member_id: body.paidByMemberId,
        group_id: body.groupId,
        amount: amountDue,
        currency: "BRL",
        month,
        year,
        status: "PENDING",
        related_account_ids: [account.id],
      });
    }
  }

  if (account.recurrence !== "ONCE") {
    const { error: nextError } = await supabaseAdmin.rpc("create_next_occurrence", {
      p_account_id: account.id,
    });
    if (nextError) {
      console.error("[accounts] falha ao gerar ocorrência do mês seguinte:", nextError);
    }
  }

  const { data: groupData } = await supabaseAdmin
    .from("groups")
    .select("name")
    .eq("id", body.groupId)
    .single();

  const { data: members } = await supabaseAdmin
    .from("group_members")
    .select("user_id")
    .eq("group_id", body.groupId)
    .is("left_at", null)
    .not("user_id", "is", null);

  if (members) {
    const notifications = members
      .filter((m) => m.user_id !== user.id)
      .map((m) => ({
        user_id: m.user_id as string,
        type: "NEW_ACCOUNT",
        payload: {
          groupId: body.groupId,
          groupName: groupData?.name ?? "",
          accountTitle: body.title,
        },
      }));
    if (notifications.length) {
      try {
        await supabaseAdmin.from("notifications").insert(notifications);
      } catch (notifError) {
        console.error("[notifications] falha ao inserir notificações:", notifError);
      }
    }
  }

  return NextResponse.json(account, { status: 201 });
}
