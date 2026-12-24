-- Rodar com: npx supabase test db
begin;
create extension if not exists pgtap;
select plan(7);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-000000000001', 'a@example.test'),
  ('00000000-0000-0000-0000-000000000002', 'b@example.test');
insert into public.profiles (id, username, name, email) values
  ('00000000-0000-0000-0000-000000000001', 'teste_a', 'A', 'a@example.test'),
  ('00000000-0000-0000-0000-000000000002', 'teste_b', 'B', 'b@example.test')
on conflict (id) do nothing;

create temp table resultado (caso text, codigo text);
grant insert on resultado to authenticated;

-- O servidor do app cria o Lar da B, com uma conta
set local role service_role;
insert into public.groups (id, name, type, code) values
  ('10000000-0000-0000-0000-000000000001', 'Lar da B', 'HOME', 'TESTE-1');
insert into public.group_members (group_id, user_id, role) values
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'ADMIN');
insert into public.accounts (id, title, amount, due_date, group_id) values
  ('20000000-0000-0000-0000-000000000001', 'Aluguel', 1000, '2026-12-10', '10000000-0000-0000-0000-000000000001');
update public.accounts set amount = 2000 where id = '20000000-0000-0000-0000-000000000001';
select public.create_next_occurrence('20000000-0000-0000-0000-000000000001');

-- A, logada, tenta entrar no Lar da B e gerar contas direto no banco
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000001","role":"authenticated"}';
do $$
begin
  insert into public.group_members (group_id, user_id, role) values
    ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', 'ADMIN');
  insert into resultado values ('invadir', 'permitido');
exception when others then insert into resultado values ('invadir', sqlstate);
end $$;
do $$
begin
  perform public.generate_monthly_recurrences();
  insert into resultado values ('gerar', 'permitido');
exception when others then insert into resultado values ('gerar', sqlstate);
end $$;
reset role;

-- Tabela criada depois da migração
create table public.teste_tabela_nova (id int);

select is((select codigo from resultado where caso = 'invadir'), '42501', 'não entra no grupo alheio');
select is((select codigo from resultado where caso = 'gerar'), '42501', 'não executa função do banco');
select is((select amount::int from public.accounts where id = '20000000-0000-0000-0000-000000000001'), 2000,
  'o servidor continua gravando');

select is_empty($$
  select r.rolname, c.relname
  from pg_class c, (values ('anon'), ('authenticated')) r(rolname)
  where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p', 'v', 'm', 'f')
    and not exists (select 1 from pg_depend d where d.objid = c.oid and d.deptype = 'e')
    and (has_table_privilege(r.rolname, c.oid, 'select, insert, update, delete, truncate, references, trigger')
      or has_any_column_privilege(r.rolname, c.oid, 'select, insert, update, references'))
$$, 'nenhuma tabela aberta, nem as novas');

select is_empty($$
  select r.rolname, c.relname
  from pg_class c, (values ('anon'), ('authenticated')) r(rolname)
  where c.relnamespace = 'public'::regnamespace and c.relkind = 'S'
    and has_sequence_privilege(r.rolname, c.oid, 'usage, select, update')
$$, 'nenhuma sequência aberta');

select is_empty($$
  select r.rolname, p.proname
  from pg_proc p, (values ('anon'), ('authenticated')) r(rolname)
  where p.pronamespace = 'public'::regnamespace
    and not exists (select 1 from pg_depend d where d.objid = p.oid and d.deptype = 'e')
    and has_function_privilege(r.rolname, p.oid, 'execute')
$$, 'nenhuma função executável');

select is_empty($$
  select c.relname, a.acao
  from pg_class c, (values ('select'), ('insert'), ('update'), ('delete')) a(acao)
  where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p')
    and not has_table_privilege('service_role', c.oid, a.acao)
$$, 'o servidor mantém acesso a todas as tabelas');

select * from finish();
rollback;
