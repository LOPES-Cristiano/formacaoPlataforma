-- Migration: Proteger campos sensíveis do perfil (xp e github_usuario) contra alteração direta pelo cliente

-- 1. Trigger para bloquear UPDATE direto em `xp` e `github_usuario` via role `authenticated`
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

-- 2. Impede INSERT de perfil já com XP diferente de 0 pelo cliente
drop policy if exists "Usuário cria próprio perfil" on public.perfil;
create policy "Usuário cria próprio perfil"
  on public.perfil for insert
  with check (auth.uid() = id and xp = 0);
