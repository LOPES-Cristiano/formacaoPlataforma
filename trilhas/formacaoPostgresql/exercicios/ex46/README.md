# Exercício 46 — Consultas Modulares com CTE (WITH)

## Objetivo
Estruturar uma consulta legível usando uma Common Table Expression (`WITH`) para organizar etapas de negócio.

## Conceito (Aprenda antes de codar)
**CTEs (Common Table Expressions)** definidas com `WITH nome_cte AS (...)` quebram queries complexas em blocos nomeados e legíveis. No PostgreSQL 12+, o planejador otimiza automaticamente CTEs (*inline*) a menos que você solicite `AS MATERIALIZED`.

## O que fazer
1. Abra o arquivo `exercicio46.sql`.
2. Defina uma CTE `WITH pedidos_pagos AS (SELECT cliente_id, total FROM pedidos WHERE status = 'PAGO')`.
3. Na consulta principal logo abaixo da CTE, liste `c.nome`, `p.id AS pedido_id` e `p.total` fazendo `INNER JOIN` entre `clientes c` e `pedidos p` onde `p.status = 'PAGO'`, ordenados por `p.total DESC`.

## Dica
A CTE fica imediatamente antes do `SELECT` principal, sem ponto e vírgula entre o `)` da CTE e o `SELECT`.

## Resultado esperado
```text
nome         | pedido_id | total
-------------+-----------+------
Ana Silva    | 101       | 4680
Carla Mendes | 104       | 1290
Bruno Costa  | 102       | 390
Bruno Costa  | 106       | 180
(4 linhas)
```
