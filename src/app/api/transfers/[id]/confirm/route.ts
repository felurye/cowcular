import { NextResponse } from "next/server";
import { canActForTransferSide } from "@/lib/group-access";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSupabase } from "@/lib/supabase-server";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const { data: transfer } = await supabaseAdmin
    .from("transfers")
    .select(
      "status, group_id, from_member:group_members!from_member_id(user_id), to_member:group_members!to_member_id(user_id)",
    )
    .eq("id", id)
    .single();

  if (!transfer) return NextResponse.json({ error: "Repasse não encontrado" }, { status: 404 });

  const fromUserId = (transfer.from_member as unknown as { user_id: string | null }).user_id;
  const toUserId = (transfer.to_member as unknown as { user_id: string | null }).user_id;

  if (!(await canActForTransferSide(toUserId, transfer.group_id, user.id)))
    return NextResponse.json({ error: "Sem permissão" }, { status: 403 });
  // PENDING também vale: quem recebe pode dar o repasse como pago direto
  if (!["PENDING", "AWAITING_CONFIRMATION"].includes(transfer.status)) {
    return NextResponse.json({ error: "Este repasse já foi resolvido" }, { status: 409 });
  }

  const { error } = await supabaseAdmin
    .from("transfers")
    .update({ status: "CONFIRMED", confirmed_at: new Date().toISOString() })
    .eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (fromUserId) {
    await supabaseAdmin.from("notifications").insert({
      user_id: fromUserId,
      type: "TRANSFER_CONFIRMED",
      payload: { transferId: id },
    });
  }

  return NextResponse.json({ ok: true });
}
