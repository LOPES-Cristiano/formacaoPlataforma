# Exercício 32 — Departamentos com folha salarial acima de 15.000

## Objetivo
Identificar os `departamento_id` cuja soma de salários ultrapasse `15000`, ordenados pela maior folha.

## Conceito (Aprenda antes de codar)
Combinar `GROUP BY`, `HAVING` e `ORDER BY` permite construir relatórios gerenciais focados apenas nos grupos que atingem uma meta ou ultrapassam um limite de custo.

## O que fazer
1. Selecione `departamento_id`, `COUNT(*) AS qtd_func` e `SUM(salario) AS folha_total` de `funcionarios`.
2. Agrupe por `departamento_id`.
3. Aplique `HAVING folha_total > 15000` e ordene por `folha_total DESC`.

## Dica
Sempre coloque `HAVING` depois de `GROUP BY` e antes de `ORDER BY`.

## Resultado esperado
```text
departamento_id | qtd_func | folha_total
----------------+----------+------------
20              | 2        | 22700      
10              | 2        | 17700      
(2 linhas)
```
