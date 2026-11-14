import { NextResponse } from "next/server";
import { canCloseGroup } from "@/lib/group-utils";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSupabase } from "@/lib/supabase-server";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const { data: member } = await supabaseAdmin
    .from("group_members")
    .select("role")
    .eq("group_id", id)
    .eq("user_id", user.id)
    .is("left_at", null)
    .single();

  if (member?.role !== "ADMIN")
    return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

  const { data: group } = await supabaseAdmin
    .from("groups")
    .select("status, deleted_at")
    .eq("id", id)
    .single();

  if (!group) return NextResponse.json({ error: "Grupo não encontrado" }, { status: 404 });
  if (!canCloseGroup(group))
    return NextResponse.json({ error: "Grupo já está encerrado" }, { status: 400 });

  const { error } = await supabaseAdmin
    .from("groups")
    .update({ status: "CLOSED", closed_at: new Date().toISOString() })
    .eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
