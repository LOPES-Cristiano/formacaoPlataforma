-- Migration: 20261124_sql_tracks.sql
-- Expande as constraints de trilha_slug para suportar mysql, postgresql e oracle

do $$
declare
  tbl text;
  cname text;
begin
  foreach tbl in array array['progresso_exercicio', 'certificado', 'projeto_entrega', 'duvida_exercicio']
  loop
    if to_regclass('public.' || tbl) is not null then
      for cname in
        select conname
        from pg_constraint
        where conrelid = ('public.' || tbl)::regclass
          and contype = 'c'
          and pg_get_constraintdef(oid) ilike '%trilha_slug%'
      loop
        execute format('alter table public.%I drop constraint %I', tbl, cname);
      end loop;

      execute format(
        'alter table public.%I add constraint %I check (trilha_slug in (''java'',''js'',''html-css'',''web'',''mysql'',''postgresql'',''oracle'',''linux-terminal'',''devops'',''seguranca''))',
        tbl,
        tbl || '_trilha_slug_check'
      );
    end if;
  end loop;
end $$;
