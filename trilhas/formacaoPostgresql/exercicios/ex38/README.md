# Exercício 38 — Ranking de Gasto por Cliente (JOIN + GROUP BY)

## Objetivo
Calcular quantos pedidos cada cliente fez e quanto gastou no total, ordenando os maiores compradores.

## Conceito (Aprenda antes de codar)
Combinar `INNER JOIN` com `GROUP BY` permite consolidar métricas por entidade (cliente, departamento, categoria) a partir de tabelas transacionais.

## O que fazer
1. Abra o arquivo `exercicio38.sql`.
2. Una `clientes c` e `pedidos p` via `INNER JOIN` em `c.id = p.cliente_id`.
3. Retorne `c.nome`, `COUNT(p.id) AS qtd_pedidos` e `SUM(p.total) AS total_gasto`, agrupando por `c.nome` e ordenando por `total_gasto DESC`.

## Dica
Use `GROUP BY c.nome ORDER BY total_gasto DESC;`.

## Resultado esperado
```text
nome         | qtd_pedidos | total_gasto
-------------+-------------+------------
Ana Silva    | 2           | 6530
Carla Mendes | 1           | 1290
Bruno Costa  | 2           | 570
Elena Souza  | 1           | 260
(4 linhas)
```
