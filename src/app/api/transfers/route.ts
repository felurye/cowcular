import { NextResponse } from "next/server";
import { isActiveMember } from "@/lib/group-access";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { getServerSupabase } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const groupId = searchParams.get("groupId");

  const supabase = await getServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const memberIds: string[] = [];

  if (groupId) {
    if (!(await isActiveMember(groupId, user.id)))
      return NextResponse.json({ error: "Sem permissão" }, { status: 403 });
  } else {
    const { data: members } = await supabaseAdmin
      .from("group_members")
      .select("id")
      .eq("user_id", user.id);
    if (members) memberIds.push(...members.map((m) => m.id));
  }

  if (!groupId && !memberIds.length) return NextResponse.json([]);

  let query = supabaseAdmin
    .from("transfers")
    .select(
      `id, amount, currency, month, year, status, group_id, description, related_account_ids,
       from_member:group_members!from_member_id(id, user_id, external_name, user:profiles(id, username, name)),
       to_member:group_members!to_member_id(id, user_id, external_name, user:profiles(id, username, name))`,
    )
    .order("created_at", { ascending: false });

  if (groupId) {
    query = query.eq("group_id", groupId);
  } else {
    query = query.or(
      `from_member_id.in.(${memberIds.join(",")}),to_member_id.in.(${memberIds.join(",")})`,
    );
  }

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Resolve as contas de origem (M-06): título e data para exibição
  const relatedIds = [
    ...new Set((data ?? []).flatMap((t) => (t.related_account_ids as string[] | null) ?? [])),
  ];

  let accountsById = new Map<string, { id: string; title: string; due_date: string | null }>();
  if (relatedIds.length) {
    const { data: accounts } = await supabaseAdmin
      .from("accounts")
      .select("id, title, due_date")
      .in("id", relatedIds);
    accountsById = new Map((accounts ?? []).map((a) => [a.id, a]));
  }

  const enriched = (data ?? []).map((t) => ({
    ...t,
    related_accounts: ((t.related_account_ids as string[] | null) ?? [])
      .map((id) => accountsById.get(id))
      .filter(Boolean),
  }));

  return NextResponse.json(enriched);
}
