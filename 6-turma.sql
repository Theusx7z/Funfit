create table if not exists public.destaque(id int primary key,musica text,dica text);
insert into public.destaque(id) values(1) on conflict(id) do nothing;
create table if not exists public.pesquisas(id bigint generated always as identity primary key,pergunta text not null,opcoes text[] not null);
create table if not exists public.votos(pesquisa_id bigint references public.pesquisas(id) on delete cascade,aluno_id uuid default auth.uid() references public.perfis(id) on delete cascade,opcao int not null,primary key(pesquisa_id,aluno_id));
create table if not exists public.conquistas(id bigint generated always as identity primary key,aluno_id uuid not null default auth.uid() references public.perfis(id) on delete cascade,nome text,texto text not null check(char_length(texto)<=120),criado_em timestamptz not null default now());
alter table public.destaque enable row level security;
alter table public.pesquisas enable row level security;
alter table public.votos enable row level security;
alter table public.conquistas enable row level security;
grant select,insert,update,delete on public.destaque,public.pesquisas,public.votos,public.conquistas to authenticated;
drop trigger if exists conquista_nome on public.conquistas;
create trigger conquista_nome before insert or update on public.conquistas for each row execute function public.placar_nome();
do $$ declare t text; begin
 foreach t in array array['destaque','pesquisas','votos','conquistas'] loop
  execute format('drop policy if exists adm on public.%I',t);
  execute format('create policy adm on public.%I for all to authenticated using(public.sou_admin()) with check(public.sou_admin())',t);
  execute format('drop policy if exists ver on public.%I',t);
 end loop;
end $$;
create policy ver on public.destaque for select to authenticated using(public.liberado());
create policy ver on public.pesquisas for select to authenticated using(public.liberado());
create policy ver on public.conquistas for select to authenticated using(public.liberado());
drop policy if exists meu on public.votos;
create policy meu on public.votos for all to authenticated using(aluno_id=auth.uid() and public.liberado()) with check(aluno_id=auth.uid() and public.liberado());
drop policy if exists meu on public.conquistas;
create policy meu on public.conquistas for all to authenticated using(aluno_id=auth.uid() and public.liberado()) with check(aluno_id=auth.uid() and public.liberado());
