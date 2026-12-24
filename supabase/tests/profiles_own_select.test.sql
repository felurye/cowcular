-- Rodar com: npx supabase test db
begin;
create extension if not exists pgtap;
select plan(6);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-000000000001', 'a@example.test'),
  ('00000000-0000-0000-0000-000000000002', 'b@example.test');
insert into public.profiles (id, username, name, email) values
  ('00000000-0000-0000-0000-000000000001', 'teste_a', 'A', 'a@example.test'),
  ('00000000-0000-0000-0000-000000000002', 'teste_b', 'B', 'b@example.test')
on conflict (id) do nothing;

-- O acesso direto é bloqueado em block_direct_access; reaberto só aqui
-- (rollback no fim) para testar a policy como segunda barreira
grant select, update on public.profiles to anon, authenticated;

create temp table lido (quem text, email text);
grant insert on lido to anon, authenticated, service_role;

-- Usuária A, logada
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-000000000001","role":"authenticated"}';
insert into lido select 'a', email from public.profiles where username like 'teste\_%';
update public.profiles set name = 'A2' where id = '00000000-0000-0000-0000-000000000001';
update public.profiles set name = 'invadido' where id = '00000000-0000-0000-0000-000000000002';

-- Visitante sem login
set local role anon;
set local request.jwt.claims = '{"role":"anon"}';
insert into lido select 'visitante', email from public.profiles where username like 'teste\_%';

-- Servidor do app
set local role service_role;
insert into lido select 'servidor', email from public.profiles where username like 'teste\_%';
reset role;

select is((select string_agg(email, ',') from lido where quem = 'a'), 'a@example.test',
  'usuário logado lê só o próprio perfil');
select is((select count(*)::int from lido where quem = 'visitante'), 0, 'visitante não lê perfis');
select is((select count(*)::int from lido where quem = 'servidor'), 2, 'o servidor continua lendo todos');
select is((select name from public.profiles where username = 'teste_a'), 'A2', 'ainda atualiza o próprio perfil');
select is((select name from public.profiles where username = 'teste_b'), 'B', 'não atualiza perfil alheio');
select policies_are('public', 'profiles', array[
  'Users can view own profile', 'Users can insert own profile', 'Users can update own profile'
]);

select * from finish();
rollback;
