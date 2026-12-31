-- FunFit: presença dos alunos. Rode UMA vez no Supabase: SQL Editor > New query > Run.
-- Cria só uma tabela nova; não altera nem apaga nada do que já existe.
create table if not exists public.presencas (
  aluno_id uuid not null default auth.uid() references public.perfis(id) on delete cascade,
  data date not null,
  vai boolean not null,
  atualizado_em timestamptz not null default now(),
  primary key (aluno_id, data)
);

alter table public.presencas enable row level security;
grant select, insert, update on public.presencas to authenticated;

-- aluno vê só a própria resposta; professor (admin) vê todas
drop policy if exists presencas_ver on public.presencas;
create policy presencas_ver on public.presencas for select to authenticated
using (aluno_id = auth.uid()
       or exists (select 1 from public.perfis p where p.id = auth.uid() and p.admin));

-- só aluno liberado responde, e só por ele mesmo
drop policy if exists presencas_criar on public.presencas;
create policy presencas_criar on public.presencas for insert to authenticated
with check (aluno_id = auth.uid()
            and exists (select 1 from public.perfis p where p.id = auth.uid() and p.status = 'ok'));

drop policy if exists presencas_mudar on public.presencas;
create policy presencas_mudar on public.presencas for update to authenticated
using (aluno_id = auth.uid())
with check (aluno_id = auth.uid()
            and exists (select 1 from public.perfis p where p.id = auth.uid() and p.status = 'ok'));
