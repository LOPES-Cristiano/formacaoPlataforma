# Exercício 32 — Folha Salarial por Departamento com HAVING

## Objetivo
Listar os departamentos cuja folha salarial mensal ultrapassa R$ 15.000,00.

## Conceito (Aprenda antes de codar)
Combinar `GROUP BY`, `SUM`, `HAVING` e `ORDER BY` permite responder perguntas estratégicas de orçamento diretamente no banco de dados.

## O que fazer
1. Abra o arquivo `exercicio32.sql`.
2. Consulte `departamento_id`, `COUNT(*)` como `qtd_pessoas` e `SUM(salario)` como `folha_total` da tabela `funcionarios`.
3. Agrupe por `departamento_id`, filtre com `HAVING folha_total > 15000` e ordene por `folha_total DESC`.

## Dica
Use `GROUP BY departamento_id HAVING folha_total > 15000 ORDER BY folha_total DESC;`.

## Resultado esperado
```text
departamento_id | qtd_pessoas | folha_total
----------------+-------------+------------
20              | 2           | 22700
10              | 2           | 17700
(2 linhas)
```
