-- Rodar com: npx supabase test db
begin;
create extension if not exists pgtap;
select plan(12);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-000000000001', 'a@example.test'),
  ('00000000-0000-0000-0000-000000000002', 'b@example.test');
insert into public.profiles (id, username, name, email) values
  ('00000000-0000-0000-0000-000000000001', 'teste_a', 'A', 'a@example.test'),
  ('00000000-0000-0000-0000-000000000002', 'teste_b', 'B', 'b@example.test')
on conflict (id) do nothing;

insert into public.groups (id, name, type, closing_mode, status, deleted_at, code) values
  ('10000000-0000-0000-0000-000000000001', 'Quitado',   'HOME', 'AUTO',   'ACTIVE', null,  'TST-1'),
  ('10000000-0000-0000-0000-000000000002', 'Em aberto', 'HOME', 'AUTO',   'ACTIVE', null,  'TST-2'),
  ('10000000-0000-0000-0000-000000000003', 'Manual',    'HOME', 'MANUAL', 'ACTIVE', null,  'TST-3'),
  ('10000000-0000-0000-0000-000000000004', 'Encerrado', 'HOME', 'AUTO',   'CLOSED', null,  'TST-4'),
  ('10000000-0000-0000-0000-000000000005', 'Excluído',  'HOME', 'AUTO',   'ACTIVE', now(), 'TST-5');

insert into public.group_members (group_id, user_id, left_at) values
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000001', null),
  ('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', now());

insert into public.accounts (title, amount, due_date, status, group_id) values
  ('antes da rotina', 999, '2026-11-30', 'PAID',     '10000000-0000-0000-0000-000000000001'),
  ('primeiro dia',    100, '2026-12-01', 'PAID',     '10000000-0000-0000-0000-000000000001'),
  ('último dia',       50, '2026-12-31', 'PAID',     '10000000-0000-0000-0000-000000000001'),
  ('adiada',            7, '2026-12-15', 'DEFERRED', '10000000-0000-0000-0000-000000000001'),
  ('mês corrente',     30, '2027-01-01', 'PAID',     '10000000-0000-0000-0000-000000000001'),
  ('paga',             80, '2026-12-10', 'PAID',     '10000000-0000-0000-0000-000000000002'),
  ('luz sem fatura',    0, '2026-12-20', 'OPEN',     '10000000-0000-0000-0000-000000000002'),
  ('manual',           10, '2026-12-10', 'PAID',     '10000000-0000-0000-0000-000000000003'),
  ('encerrado',        10, '2026-12-10', 'PAID',     '10000000-0000-0000-0000-000000000004'),
  ('excluído',         10, '2026-12-10', 'PAID',     '10000000-0000-0000-0000-000000000005');

create temp view fechados as
  select b.* from public.monthly_balances b join public.groups g on g.id = b.group_id
  where g.code like 'TST-%' and b.status = 'CLOSED';

select public.close_auto_months('2026-12-31');
select is((select count(*) from fechados), 0::bigint, 'não fecha o mês antes de ele acabar');

select public.close_auto_months('2027-01-01');
select results_eq(
  'select group_id, month, year, total_expense from fechados',
  $$values ('10000000-0000-0000-0000-000000000001'::uuid, 12, 2026, 150.00::numeric)$$,
  'fecha só dezembro do Lar automático quitado, somando só contas pagas'
);
select isnt((select closed_at from fechados), null, 'grava a data do fechamento');
select is(
  (select array_agg(user_id) from public.notifications where payload->>'groupName' = 'Quitado'),
  array['00000000-0000-0000-0000-000000000001'::uuid],
  'notifica só quem ainda é membro'
);
select is(
  (select payload->>'month' from public.notifications where payload->>'groupName' = 'Quitado'),
  '12', 'a notificação informa o mês'
);

select public.close_auto_months('2027-01-02');
select is((select count(*) from fechados), 1::bigint, 'rodar de novo não fecha nada novo');
select is(
  (select count(*) from public.notifications where payload->>'groupName' = 'Quitado'),
  1::bigint, 'rodar de novo não repete a notificação'
);

-- A fatura chega e é paga em fevereiro: dezembro ainda é fechado
update public.accounts set amount = 20, status = 'PAID' where title = 'luz sem fatura';
insert into public.monthly_balances (group_id, month, year, status)
  values ('10000000-0000-0000-0000-000000000002', 12, 2026, 'OPEN');
select public.close_auto_months('2027-02-10');
select is(
  (select total_expense from fechados where group_id = '10000000-0000-0000-0000-000000000002'),
  100.00::numeric, 'fecha com atraso quando a última conta é paga'
);
select is(
  (select count(*) from fechados where group_id in (
    '10000000-0000-0000-0000-000000000003',
    '10000000-0000-0000-0000-000000000004',
    '10000000-0000-0000-0000-000000000005')),
  0::bigint, 'ignora Lar manual, encerrado ou excluído'
);
select is(
  (select count(*) from fechados where (year, month) < (2026, 12)),
  0::bigint, 'não fecha meses anteriores à rotina'
);

select ok(not has_function_privilege('anon', 'public.close_auto_months(date)', 'execute'), 'anon não executa');
select ok(not has_function_privilege('authenticated', 'public.close_auto_months(date)', 'execute'), 'authenticated não executa');

select * from finish();
rollback;
