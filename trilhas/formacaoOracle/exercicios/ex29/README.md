# Exercício 29 — Faturamento Agrupado por Status de Pedido

> **Missão 4 — Agregações & Relatórios Corporativos**

## Objetivo

Consolidar quantidade de pedidos e soma dos valores por `status` na tabela `pedidos`.

## Conceito (Aprenda antes de codar)

Podemos combinar múltiplas funções de agregação (`COUNT`, `SUM`, `AVG`) sobre o mesmo `GROUP BY` para gerar visões executivas em uma única consulta SQL.

## O que fazer

1. Consulte a tabela `pedidos`.
2. Retorne `status`, `COUNT(*)` como `qtd_pedidos` e `SUM(total)` como `valor_total`.
3. Agrupe por `status` e ordene por `valor_total DESC`.

## Dica

Agrupe por `status` e use o alias `valor_total` no `ORDER BY`.

## Resultado esperado

3 linhas: `PAGO` (4 pedidos, 6540), `PENDENTE` (1 pedido, 1850) e `CANCELADO` (1 pedido, 260).
