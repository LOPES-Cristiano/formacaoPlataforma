-- Migration: 20261124_devmedia_features.sql
-- 1) Atualiza constraint de progresso_exercicio para suportar todas as 7 trilhas
-- 2) Adiciona tabelas: certificado, projeto_entrega e duvida_exercicio com RLS

do $$
begin
  if exists (
    select 1
    from pg_constraint
    where conname = 'progresso_exercicio_trilha_slug_check'
      and conrelid = 'public.progresso_exercicio'::regclass
  ) then
    alter table public.progresso_exercicio
      drop constraint progresso_exercicio_trilha_slug_check;
  end if;
end $$;

alter table public.progresso_exercicio
  add constraint progresso_exercicio_trilha_slug_check
  check (trilha_slug in ('java', 'js', 'html-css', 'web', 'linux-terminal', 'devops', 'seguranca'));

-- Certificados verificáveis de proficiência por trilha
create table if not exists public.certificado (
  id uuid default gen_random_uuid() primary key,
  codigo text not null unique,
  usuario_id uuid references public.perfil(id) on delete cascade not null,
  trilha_slug text not null check (trilha_slug in ('java', 'js', 'html-css', 'web', 'linux-terminal', 'devops', 'seguranca')),
  nome_aluno text not null,
  nota_pct integer not null check (nota_pct >= 0 and nota_pct <= 100),
  acertos integer not null default 0,
  total_questoes integer not null default 10,
  carga_horaria integer not null default 12,
  data_emissao timestamptz not null default now(),
  unique (usuario_id, trilha_slug)
);

create index if not exists idx_certificado_codigo on public.certificado (codigo);
create index if not exists idx_certificado_usuario on public.certificado (usuario_id);

alter table public.certificado enable row level security;

drop policy if exists "Certificados são públicos para verificação" on public.certificado;
create policy "Certificados são públicos para verificação"
  on public.certificado for select
  using (true);

drop policy if exists "Usuário emite próprio certificado" on public.certificado;
create policy "Usuário emite próprio certificado"
  on public.certificado for insert
  with check (auth.uid() = usuario_id);

drop policy if exists "Usuário atualiza próprio certificado" on public.certificado;
create policy "Usuário atualiza próprio certificado"
  on public.certificado for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

-- Entregas de Projetos de Portfólio por Missão
create table if not exists public.projeto_entrega (
  id uuid default gen_random_uuid() primary key,
  usuario_id uuid references public.perfil(id) on delete cascade not null,
  trilha_slug text not null check (trilha_slug in ('java', 'js', 'html-css', 'web', 'linux-terminal', 'devops', 'seguranca')),
  missao_id text not null,
  titulo text not null,
  repo_url text not null,
  demo_url text,
  resumo text,
  data_entrega timestamptz not null default now(),
  unique (usuario_id, trilha_slug, missao_id)
);

create index if not exists idx_projeto_entrega_usuario on public.projeto_entrega (usuario_id);

alter table public.projeto_entrega enable row level security;

drop policy if exists "Projetos entregues são públicos no portfólio" on public.projeto_entrega;
create policy "Projetos entregues são públicos no portfólio"
  on public.projeto_entrega for select
  using (true);

drop policy if exists "Usuário envia próprio projeto" on public.projeto_entrega;
create policy "Usuário envia próprio projeto"
  on public.projeto_entrega for insert
  with check (auth.uid() = usuario_id);

drop policy if exists "Usuário atualiza próprio projeto" on public.projeto_entrega;
create policy "Usuário atualiza próprio projeto"
  on public.projeto_entrega for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

drop policy if exists "Usuário remove próprio projeto" on public.projeto_entrega;
create policy "Usuário remove próprio projeto"
  on public.projeto_entrega for delete
  using (auth.uid() = usuario_id);

-- Dúvidas contextualizadas por exercício
create table if not exists public.duvida_exercicio (
  id uuid default gen_random_uuid() primary key,
  usuario_id uuid references public.perfil(id) on delete cascade not null,
  trilha_slug text not null check (trilha_slug in ('java', 'js', 'html-css', 'web', 'linux-terminal', 'devops', 'seguranca')),
  exercicio_slug text not null check (length(trim(exercicio_slug)) > 0),
  autor_nome text not null,
  autor_avatar text,
  titulo text not null,
  pergunta text not null,
  codigo_trecho text,
  respostas jsonb not null default '[]'::jsonb,
  resolvida boolean not null default false,
  data_cadastro timestamptz not null default now()
);

create index if not exists idx_duvida_exercicio_ctx
  on public.duvida_exercicio (trilha_slug, exercicio_slug, data_cadastro desc);

alter table public.duvida_exercicio enable row level security;

drop policy if exists "Dúvidas são públicas para leitura" on public.duvida_exercicio;
create policy "Dúvidas são públicas para leitura"
  on public.duvida_exercicio for select
  using (true);

drop policy if exists "Usuário autenticado cria dúvida" on public.duvida_exercicio;
create policy "Usuário autenticado cria dúvida"
  on public.duvida_exercicio for insert
  with check (auth.uid() = usuario_id);

drop policy if exists "Usuário autenticado responde ou atualiza dúvida" on public.duvida_exercicio;
create policy "Usuário autenticado responde ou atualiza dúvida"
  on public.duvida_exercicio for update
  using (auth.uid() is not null);
