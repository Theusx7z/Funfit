create table if not exists public.config(id int primary key);
alter table public.config add column if not exists valor numeric not null default 100;
alter table public.config add column if not exists pix text;
alter table public.config add column if not exists recebedor text;
alter table public.config add column if not exists cidade text;
insert into public.config(id) values(1) on conflict(id) do nothing;

alter table public.config enable row level security;
revoke all on public.config from anon;
grant select,insert,update on public.config to authenticated;

do $$ declare p record; begin
 for p in select policyname from pg_policies where schemaname='public' and tablename='config'
 loop execute format('drop policy %I on public.config',p.policyname); end loop;
end $$;

create policy config_ver on public.config for select to authenticated using(true);
create policy config_admin on public.config for all to authenticated
using(public.sou_admin()) with check(public.sou_admin());
