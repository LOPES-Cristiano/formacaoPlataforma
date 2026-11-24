# Exercício 31 — Filtrando Grupos com HAVING

## Objetivo
Identificar estados que possuem pelo menos 2 clientes cadastrados usando filtro pós-agregação `HAVING`.

## Conceito (Aprenda antes de codar)
`WHERE` filtra linhas individuais **antes** do agrupamento; `HAVING` filtra grupos **depois** que `GROUP BY` e as funções agregadas foram calculadas.

## O que fazer
1. Abra o arquivo `exercicio31.sql`.
2. Consulte `estado` e `COUNT(*)` como `qtd_clientes` da tabela `clientes`.
3. Agrupe por `estado` e filtre com `HAVING qtd_clientes >= 2` (no PostgreSQL nativo também se usa `HAVING COUNT(*) >= 2`).

## Dica
No simulador, use o alias definido no `SELECT`: `HAVING qtd_clientes >= 2`.

## Resultado esperado
```text
estado | qtd_clientes
-------+-------------
SP     | 2
PR     | 2
(2 linhas)
```
