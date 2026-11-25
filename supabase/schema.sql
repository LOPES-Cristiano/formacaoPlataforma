-- Schema para o Supabase (Postgres + RLS)
-- Script idempotente: pode ser executado novamente sem erros.

-- 1. Perfis de usuário
create table if not exists public.perfil (
  id uuid references auth.users(id) on delete cascade primary key,
  github_usuario text,
  nome_completo text,
  avatar_url text,
  xp integer not null default 0 check (xp >= 0),
  tema_preferido text not null default 'system' check (tema_preferido in ('light', 'dark', 'system')),
  data_cadastro timestamptz not null default now(),
  data_atualizacao timestamptz not null default now()
);

alter table public.perfil
  add column if not exists tema_preferido text not null default 'system'
  check (tema_preferido in ('light', 'dark', 'system'));

-- 2. Progresso nos exercícios
create table if not exists public.progresso_exercicio (
  id bigint generated always as identity primary key,
  usuario_id uuid references public.perfil(id) on delete cascade not null,
  trilha_slug text not null check (trilha_slug in ('introducao', 'git-github', 'http-apis', 'spring-boot', 'react-nextjs', 'java', 'js', 'html-css', 'css-avancado', 'web', 'mysql', 'postgresql', 'oracle', 'linux-terminal', 'devops', 'seguranca', 'system-design')),
  exercicio_slug text not null check (length(trim(exercicio_slug)) > 0),
  situacao text not null default 'em_andamento' check (situacao in ('em_andamento', 'concluido')),
  quiz_aprovado boolean not null default false,
  tentativas integer not null default 1 check (tentativas >= 1),
  codigo_enviado text,
  data_conclusao timestamptz,
  data_cadastro timestamptz not null default now(),
  data_atualizacao timestamptz not null default now(),
  unique (usuario_id, trilha_slug, exercicio_slug)
);

-- 3. Notificações do aluno
create table if not exists public.notificacao (
  id uuid default gen_random_uuid() primary key,
  usuario_id uuid references public.perfil(id) on delete cascade not null,
  titulo text not null,
  descricao text,
  tipo text not null default 'info' check (tipo in ('default', 'info', 'success', 'warning', 'danger')),
  href text,
  lida boolean not null default false,
  data_cadastro timestamptz not null default now()
);

-- 4. Índices para consultas frequentes
create index if not exists idx_progresso_exercicio_usuario_trilha
  on public.progresso_exercicio (usuario_id, trilha_slug);

create index if not exists idx_progresso_exercicio_concluidos
  on public.progresso_exercicio (situacao, data_conclusao desc);

create index if not exists idx_perfil_xp
  on public.perfil (xp desc);

create index if not exists idx_notificacao_usuario_data
  on public.notificacao (usuario_id, data_cadastro desc);

-- 5. Função e triggers para atualizar data_atualizacao automaticamente
create or replace function public.atualizar_data_atualizacao()
returns trigger
language plpgsql
as $$
begin
  new.data_atualizacao = now();
  return new;
end;
$$;

drop trigger if exists trg_perfil_data_atualizacao on public.perfil;
create trigger trg_perfil_data_atualizacao
  before update on public.perfil
  for each row execute function public.atualizar_data_atualizacao();

-- Protege colunas sensíveis do perfil contra alteração direta pelo cliente (DevTools/API)
create or replace function public.proteger_campos_perfil()
returns trigger
language plpgsql
as $$
begin
  if auth.role() = 'authenticated' then
    if new.xp is distinct from old.xp then
      raise exception 'Alteração direta de xp não permitida.';
    end if;
    if new.github_usuario is distinct from old.github_usuario then
      raise exception 'Alteração direta de github_usuario não permitida.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_perfil_proteger_campos on public.perfil;
create trigger trg_perfil_proteger_campos
  before update on public.perfil
  for each row execute function public.proteger_campos_perfil();

drop trigger if exists trg_progresso_exercicio_data_atualizacao on public.progresso_exercicio;
create trigger trg_progresso_exercicio_data_atualizacao
  before update on public.progresso_exercicio
  for each row execute function public.atualizar_data_atualizacao();

-- 6. Trigger para criar perfil + notificação de boas-vindas no cadastro
create or replace function public.ao_criar_usuario()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfil (id, github_usuario, nome_completo, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data ->> 'user_name',
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;

  insert into public.notificacao (usuario_id, titulo, descricao, tipo, href)
  values (
    new.id,
    'Bem-vindo à Formação Dev!',
    'Sua conta foi conectada. Conclua exercícios e quizzes para acumular XP e subir no ranking.',
    'success',
    '/'
  );

  return new;
end;
$$;

drop trigger if exists trg_auth_usuario_criado on auth.users;
create trigger trg_auth_usuario_criado
  after insert on auth.users
  for each row execute function public.ao_criar_usuario();

-- 7. Row Level Security (RLS)
alter table public.perfil enable row level security;
alter table public.progresso_exercicio enable row level security;
alter table public.notificacao enable row level security;

-- Policies: perfil (leitura pública para ranking/comunidade, escrita apenas do próprio dono)
drop policy if exists "Usuário vê próprio perfil" on public.perfil;
drop policy if exists "Perfis visíveis para comunidade e ranking" on public.perfil;
create policy "Perfis visíveis para comunidade e ranking"
  on public.perfil for select
  using (true);

drop policy if exists "Usuário cria próprio perfil" on public.perfil;
create policy "Usuário cria próprio perfil"
  on public.perfil for insert
  with check (auth.uid() = id and xp = 0);

drop policy if exists "Usuário atualiza próprio perfil" on public.perfil;
create policy "Usuário atualiza próprio perfil"
  on public.perfil for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Policies: progresso_exercicio
drop policy if exists "Usuário vê próprio progresso" on public.progresso_exercicio;
create policy "Usuário vê próprio progresso"
  on public.progresso_exercicio for select
  using (auth.uid() = usuario_id or situacao = 'concluido');

drop policy if exists "Usuário registra próprio progresso" on public.progresso_exercicio;
create policy "Usuário registra próprio progresso"
  on public.progresso_exercicio for insert
  with check (auth.uid() = usuario_id);

drop policy if exists "Usuário atualiza próprio progresso" on public.progresso_exercicio;
create policy "Usuário atualiza próprio progresso"
  on public.progresso_exercicio for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

drop policy if exists "Usuário remove próprio progresso" on public.progresso_exercicio;
create policy "Usuário remove próprio progresso"
  on public.progresso_exercicio for delete
  using (auth.uid() = usuario_id);

-- Policies: notificacao
drop policy if exists "Usuário vê próprias notificações" on public.notificacao;
create policy "Usuário vê próprias notificações"
  on public.notificacao for select
  using (auth.uid() = usuario_id);

drop policy if exists "Usuário cria próprias notificações" on public.notificacao;
create policy "Usuário cria próprias notificações"
  on public.notificacao for insert
  with check (auth.uid() = usuario_id);

drop policy if exists "Usuário atualiza próprias notificações" on public.notificacao;
create policy "Usuário atualiza próprias notificações"
  on public.notificacao for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);

drop policy if exists "Usuário remove próprias notificações" on public.notificacao;
create policy "Usuário remove próprias notificações"
  on public.notificacao for delete
  using (auth.uid() = usuario_id);


-- 8. Certificados verificáveis de proficiência
create table if not exists public.certificado (
  id uuid default gen_random_uuid() primary key,
  codigo text not null unique,
  usuario_id uuid references public.perfil(id) on delete cascade not null,
  trilha_slug text not null check (trilha_slug in ('introducao', 'git-github', 'http-apis', 'spring-boot', 'react-nextjs', 'java', 'js', 'html-css', 'css-avancado', 'web', 'mysql', 'postgresql', 'oracle', 'linux-terminal', 'devops', 'seguranca', 'system-design')),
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
  on public.certificado for select using (true);

-- Emissão e atualização de certificados ocorrem exclusivamente no servidor (service_role)
drop policy if exists "Usuário emite próprio certificado" on public.certificado;
drop policy if exists "Usuário atualiza próprio certificado" on public.certificado;

-- 9. Projetos de Portfólio entregues por Missão
create table if not exists public.projeto_entrega (
  id uuid default gen_random_uuid() primary key,
  usuario_id uuid references public.perfil(id) on delete cascade not null,
  trilha_slug text not null check (trilha_slug in ('introducao', 'git-github', 'http-apis', 'spring-boot', 'react-nextjs', 'java', 'js', 'html-css', 'css-avancado', 'web', 'mysql', 'postgresql', 'oracle', 'linux-terminal', 'devops', 'seguranca', 'system-design')),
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
  on public.projeto_entrega for select using (true);

drop policy if exists "Usuário envia próprio projeto" on public.projeto_entrega;
create policy "Usuário envia próprio projeto"
  on public.projeto_entrega for insert with check (auth.uid() = usuario_id);

drop policy if exists "Usuário atualiza próprio projeto" on public.projeto_entrega;
create policy "Usuário atualiza próprio projeto"
  on public.projeto_entrega for update using (auth.uid() = usuario_id) with check (auth.uid() = usuario_id);

drop policy if exists "Usuário remove próprio projeto" on public.projeto_entrega;
create policy "Usuário remove próprio projeto"
  on public.projeto_entrega for delete using (auth.uid() = usuario_id);

-- 10. Dúvidas contextualizadas por exercício
create table if not exists public.duvida_exercicio (
  id uuid default gen_random_uuid() primary key,
  usuario_id uuid references public.perfil(id) on delete cascade not null,
  trilha_slug text not null check (trilha_slug in ('introducao', 'git-github', 'http-apis', 'spring-boot', 'react-nextjs', 'java', 'js', 'html-css', 'css-avancado', 'web', 'mysql', 'postgresql', 'oracle', 'linux-terminal', 'devops', 'seguranca', 'system-design')),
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
  on public.duvida_exercicio for select using (true);

drop policy if exists "Usuário autenticado cria dúvida" on public.duvida_exercicio;
create policy "Usuário autenticado cria dúvida"
  on public.duvida_exercicio for insert with check (auth.uid() = usuario_id);

drop policy if exists "Usuário autenticado responde ou atualiza dúvida" on public.duvida_exercicio;
drop policy if exists "Autor atualiza própria dúvida" on public.duvida_exercicio;
create policy "Autor atualiza própria dúvida"
  on public.duvida_exercicio for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);
