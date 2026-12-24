-- ============================================================
-- PERFIL: CADA PESSOA LÊ APENAS O PRÓPRIO
-- ============================================================
-- A regra anterior deixava qualquer usuário logado ler todos os
-- perfis, com e-mail, direto pela API do Supabase. O app não depende
-- dela: as rotas leem nome e username de outras pessoas com a service
-- role, que ignora RLS.
drop policy "Profiles are viewable by authenticated users" on public.profiles;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);
