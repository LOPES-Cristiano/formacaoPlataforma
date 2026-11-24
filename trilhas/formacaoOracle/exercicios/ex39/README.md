# Exercício 39 — Total Comprado por Cliente (JOIN + GROUP BY)

> **Missão 5 — JOINs & Consultas Multi-Tabela**

## Objetivo

Combinar `INNER JOIN` e `GROUP BY` para gerar um ranking de clientes pelo valor total comprado.

## Conceito (Aprenda antes de codar)

Cruzar tabelas e depois agregar os resultados é o coração de qualquer relatório gerencial em Oracle BI/Analytics. Primeiro o banco executa o `JOIN`, depois agrupa pelo cliente (`GROUP BY c.nome`) e por fim ordena pelo total gasto.

## O que fazer

1. Una `clientes c` com `pedidos p` (`ON c.id = p.cliente_id`).
2. Selecione `c.nome AS cliente`, `COUNT(p.id) AS qtd_pedidos` e `SUM(p.total) AS total_gasto`.
3. Agrupe por `c.nome` e ordene por `total_gasto DESC`.

## Dica

Lembre-se de incluir `c.nome` na cláusula `GROUP BY`.

## Resultado esperado

4 linhas ordenadas do maior comprador (`Ana Silva`, 2 pedidos, 6530) até `Elena Souza` (1 pedido, 260).
