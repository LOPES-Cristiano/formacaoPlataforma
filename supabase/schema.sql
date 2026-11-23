-- Schema para o Supabase (Postgres + RLS)
-- Script idempotente: pode ser executado novamente sem erros.

-- 1. Perfis de usuário
create table if not exists public.perfil (
  id uuid references auth.users(id) on delete cascade primary key,
  github_usuario text,
  nome_completo text,
  avatar_url text,
  xp integer not null default 0 check (xp >= 0),
  data_cadastro timestamptz not null default now(),
  data_atualizacao timestamptz not null default now()
);

-- 2. Progresso nos exercícios
create table if not exists public.progresso_exercicio (
  id bigint generated always as identity primary key,
  usuario_id uuid references public.perfil(id) on delete cascade not null,
  trilha_slug text not null check (trilha_slug in ('java', 'js', 'html-css', 'web')),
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

-- 3. Índices para consultas frequentes
create index if not exists idx_progresso_exercicio_usuario_trilha
  on public.progresso_exercicio (usuario_id, trilha_slug);

create index if not exists idx_perfil_xp
  on public.perfil (xp desc);

-- 4. Função e triggers para atualizar data_atualizacao automaticamente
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

drop trigger if exists trg_progresso_exercicio_data_atualizacao on public.progresso_exercicio;
create trigger trg_progresso_exercicio_data_atualizacao
  before update on public.progresso_exercicio
  for each row execute function public.atualizar_data_atualizacao();

-- 5. Trigger para criar perfil automaticamente no cadastro (GitHub OAuth / Email)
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
  return new;
end;
$$;

drop trigger if exists trg_auth_usuario_criado on auth.users;
create trigger trg_auth_usuario_criado
  after insert on auth.users
  for each row execute function public.ao_criar_usuario();

-- 6. Row Level Security (RLS)
alter table public.perfil enable row level security;
alter table public.progresso_exercicio enable row level security;

-- Policies: perfil
drop policy if exists "Usuário vê próprio perfil" on public.perfil;
create policy "Usuário vê próprio perfil"
  on public.perfil for select
  using (auth.uid() = id);

drop policy if exists "Usuário cria próprio perfil" on public.perfil;
create policy "Usuário cria próprio perfil"
  on public.perfil for insert
  with check (auth.uid() = id);

drop policy if exists "Usuário atualiza próprio perfil" on public.perfil;
create policy "Usuário atualiza próprio perfil"
  on public.perfil for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Policies: progresso_exercicio
drop policy if exists "Usuário vê próprio progresso" on public.progresso_exercicio;
create policy "Usuário vê próprio progresso"
  on public.progresso_exercicio for select
  using (auth.uid() = usuario_id);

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
