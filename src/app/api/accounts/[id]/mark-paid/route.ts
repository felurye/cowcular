import { NextResponse } from "next/server";
import { isActiveMember } from "@/lib/group-access";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSupabase } from "@/lib/supabase-server";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const { data: account } = await supabaseAdmin
    .from("accounts")
    .select("group_id")
    .eq("id", id)
    .single();

  if (!account) return NextResponse.json({ error: "Conta não encontrada" }, { status: 404 });
  if (!(await isActiveMember(account.group_id, user.id)))
    return NextResponse.json({ error: "Sem permissão" }, { status: 403 });

  const { error } = await supabaseAdmin.from("accounts").update({ status: "PAID" }).eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
