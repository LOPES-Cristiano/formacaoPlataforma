-- Migração: endurece políticas RLS em `certificado` e `duvida_exercicio`
-- Idempotente: pode ser executada com segurança em bancos já provisionados.

-- 1. `certificado`: remove INSERT/UPDATE direto pelo cliente autenticado.
-- A emissão passa a ocorrer exclusivamente via backend (`/api/certificados`) com `service_role`
-- após correção autoritativa das respostas no servidor.
drop policy if exists "Usuário emite próprio certificado" on public.certificado;
drop policy if exists "Usuário atualiza próprio certificado" on public.certificado;

-- 2. `duvida_exercicio`: restringe UPDATE direto pelo cliente apenas ao autor da dúvida.
-- Respostas de outros usuários são anexadas exclusivamente via backend (`/api/duvidas`) com `service_role`.
drop policy if exists "Usuário autenticado responde ou atualiza dúvida" on public.duvida_exercicio;
drop policy if exists "Autor atualiza própria dúvida" on public.duvida_exercicio;
create policy "Autor atualiza própria dúvida"
  on public.duvida_exercicio for update
  using (auth.uid() = usuario_id)
  with check (auth.uid() = usuario_id);
