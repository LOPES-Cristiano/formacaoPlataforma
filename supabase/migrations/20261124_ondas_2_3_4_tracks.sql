-- Migração: adiciona as trilhas das Ondas 2, 3 e 4 ('git-github', 'http-apis', 'spring-boot', 'react-nextjs')
-- além de 'introducao' nas constraints CHECK de trilha_slug.
-- Idempotente: pode ser executada com segurança em bancos já provisionados.

do $$
declare
  tbl text;
  cname text;
begin
  foreach tbl in array array['progresso_exercicio', 'certificado', 'projeto_entrega', 'duvida_exercicio']
  loop
    for cname in
      select conname
      from pg_constraint
      where conrelid = format('public.%I', tbl)::regclass
        and contype = 'c'
        and pg_get_constraintdef(oid) ilike '%trilha_slug%'
    loop
      execute format('alter table public.%I drop constraint if exists %I', tbl, cname);
    end loop;

    execute format(
      'alter table public.%I add constraint %I check (trilha_slug in (''introducao'', ''git-github'', ''http-apis'', ''spring-boot'', ''react-nextjs'', ''java'', ''js'', ''html-css'', ''web'', ''mysql'', ''postgresql'', ''oracle'', ''linux-terminal'', ''devops'', ''seguranca'', ''system-design''))',
      tbl,
      tbl || '_trilha_slug_check'
    );
  end loop;
end $$;
