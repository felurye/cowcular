-- ============================================================
-- BLOQUEIO DO ACESSO DIRETO AO BANCO
-- ============================================================
-- O app só lê e grava pelo servidor, com a service role. O acesso direto
-- de anon/authenticated pela API do Supabase não tem uso e permitia, por
-- exemplo, entrar como ADMIN no grupo de outra pessoa.
-- As policies de RLS continuam como segunda barreira.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;

-- Todo PUBLIC executa funções por padrão, inclusive as security definer
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on all functions in schema public to service_role;

-- O que for criado depois também nasce fechado. Exceção: função nova ainda
-- nasce executável por PUBLIC e precisa do próprio revoke (o teste acusa).
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke execute on functions from anon, authenticated;
