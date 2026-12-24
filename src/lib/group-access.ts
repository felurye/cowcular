import { supabaseAdmin } from "@/lib/supabase-admin";

// supabaseAdmin ignora o RLS: toda rota que lê ou altera dados de um
// grupo precisa passar por aqui. Em caso de erro na consulta, nega.
export async function isActiveMember(
  groupId: string | null | undefined,
  userId: string,
): Promise<boolean> {
  if (!groupId) return false;
  const { data } = await supabaseAdmin
    .from("group_members")
    .select("id")
    .eq("group_id", groupId)
    .eq("user_id", userId)
    .is("left_at", null)
    .limit(1);
  return !!data?.length;
}

// Impede lançar contas e repasses em nome de membros de outro grupo.
// Aceita quem já saiu: contas antigas ainda citam ex-membros.
export async function allMembersOfGroup(groupId: string, memberIds: string[]): Promise<boolean> {
  const ids = [...new Set(memberIds)];
  if (!ids.length) return true;
  const { data } = await supabaseAdmin
    .from("group_members")
    .select("id")
    .eq("group_id", groupId)
    .in("id", ids);
  return data?.length === ids.length;
}

// Só a própria pessoa responde pelo seu lado do repasse, mesmo depois
// de sair do grupo. Participante externo não tem conta: qualquer
// membro ativo registra por ele.
export async function canActForTransferSide(
  sideUserId: string | null,
  groupId: string,
  userId: string,
): Promise<boolean> {
  return sideUserId ? sideUserId === userId : isActiveMember(groupId, userId);
}
