import { NextResponse } from "next/server";
import { canActForTransferSide } from "@/lib/group-access";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSupabase } from "@/lib/supabase-server";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as { description?: string };
  const description = body.description?.trim() || null;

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

  if (!(await canActForTransferSide(fromUserId, transfer.group_id, user.id)))
    return NextResponse.json({ error: "Sem permissão" }, { status: 403 });
  if (transfer.status !== "PENDING") {
    return NextResponse.json({ error: "Este repasse não está pendente" }, { status: 409 });
  }

  const patch: Record<string, unknown> = { status: "AWAITING_CONFIRMATION" };
  if (description) patch.description = description;

  const { error } = await supabaseAdmin.from("transfers").update(patch).eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  if (toUserId) {
    await supabaseAdmin.from("notifications").insert({
      user_id: toUserId,
      type: "TRANSFER_PENDING",
      payload: { transferId: id },
    });
  }

  return NextResponse.json({ ok: true });
}
