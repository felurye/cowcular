-- ============================================================
-- FECHAMENTO MENSAL AUTOMÁTICO (LARES COM closing_mode = 'AUTO')
-- ============================================================
-- Fecha os meses já encerrados no calendário que não têm mais
-- contas em aberto. Mês com conta OPEN espera: fechar bloquearia a
-- edição da conta e a deixaria fora do total. Por isso o job é
-- diário, e não só no dia 1.
-- Mesmo cálculo e notificação do fechamento manual
-- (src/app/api/balances/close/route.ts). Meses sem contas são
-- ignorados. Idempotente: mês já fechado não é refeito nem
-- notificado de novo. Retorna o total de meses fechados.
create or replace function public.close_auto_months(
  p_today date default (now() at time zone 'America/Sao_Paulo')::date
)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row    record;
  v_closed integer := 0;
begin
  for v_row in
    select
      a.group_id,
      g.name as group_name,
      extract(month from a.due_date)::integer as month,
      extract(year from a.due_date)::integer as year,
      coalesce(sum(a.amount) filter (where a.status = 'PAID'), 0) as total_expense
    from public.accounts a
    join public.groups g on g.id = a.group_id
    where g.type = 'HOME'
      and g.closing_mode = 'AUTO'
      and g.status = 'ACTIVE'
      and g.deleted_at is null
      -- Não fecha retroativamente meses anteriores a esta rotina
      and a.due_date >= date '2026-12-01'
      and a.due_date < date_trunc('month', p_today)::date
    group by a.group_id, g.name, 3, 4
    having not bool_or(a.status = 'OPEN')
  loop
    insert into public.monthly_balances as b
      (group_id, month, year, status, total_expense, closed_at)
    values
      (v_row.group_id, v_row.month, v_row.year, 'CLOSED', v_row.total_expense, now())
    on conflict (group_id, month, year) do update
      set status = 'CLOSED',
          total_expense = excluded.total_expense,
          closed_at = excluded.closed_at
      where b.status <> 'CLOSED';

    if found then
      v_closed := v_closed + 1;

      insert into public.notifications (user_id, type, payload)
      select
        m.user_id,
        'MONTH_CLOSED',
        jsonb_build_object(
          'groupId', v_row.group_id,
          'groupName', v_row.group_name,
          'month', v_row.month,
          'year', v_row.year
        )
      from public.group_members m
      where m.group_id = v_row.group_id
        and m.left_at is null
        and m.user_id is not null;
    end if;
  end loop;

  return v_closed;
end;
$$;

-- Só o job executa: sem isto, qualquer cliente poderia chamar via RPC
revoke execute on function public.close_auto_months(date) from public, anon, authenticated;

-- Job diário às 03:00 UTC (meia-noite em America/Sao_Paulo)
do $$
begin
  if exists (select 1 from pg_available_extensions where name = 'pg_cron') then
    create extension if not exists pg_cron;
    perform cron.schedule(
      'close-auto-months',
      '0 3 * * *',
      'select public.close_auto_months()'
    );
  else
    raise notice 'pg_cron indisponível; job close-auto-months não agendado';
  end if;
end;
$$;
