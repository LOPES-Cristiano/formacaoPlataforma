# Exercício 40 — Folha Salarial por Nome de Departamento

> **Missão 5 — JOINs & Consultas Multi-Tabela**

## Objetivo

Gerar o resumo executivo de equipe e folha mensal exibindo o **nome** de cada departamento.

## Conceito (Aprenda antes de codar)

No exercício 30 agrupamos apenas por `departamento_id`. Agora, unindo `departamentos` com `funcionarios`, entregamos um relatório pronto para a diretoria com os nomes legíveis das áreas.

## O que fazer

1. Una `departamentos d` com `funcionarios f` (`ON d.id = f.departamento_id`).
2. Selecione `d.nome AS departamento`, `COUNT(f.id) AS equipe` e `SUM(f.salario) AS folha_mensal`.
3. Agrupe por `d.nome` e ordene por `folha_mensal DESC`.

## Dica

Agrupe pela coluna `d.nome` e ordene pelo alias `folha_mensal DESC`.

## Resultado esperado

4 linhas: `Dados` (2 pessoas, 22700), `Engenharia` (2 pessoas, 17700), `Produto` (1 pessoa, 11000) e `Segurança` (1 pessoa, 9800).
