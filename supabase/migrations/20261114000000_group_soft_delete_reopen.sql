-- Feature: reabertura de grupos encerrados e exclusão lógica
ALTER TABLE public.groups ADD COLUMN deleted_at timestamptz;

-- Grupos excluídos (soft delete) deixam de ser visíveis para os membros
DROP POLICY IF EXISTS "Members can view their groups" ON public.groups;
CREATE POLICY "Members can view their groups"
  ON public.groups FOR SELECT
  USING (
    deleted_at IS NULL
    AND auth.uid() IS NOT NULL
    AND public.is_group_member(id, auth.uid())
  );
