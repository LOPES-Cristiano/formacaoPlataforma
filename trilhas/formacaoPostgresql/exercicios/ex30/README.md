# Exercício 30 — Resumo de Pedidos e Receita por Status

## Objetivo
Consolidar a quantidade de pedidos e o valor total agrupados por `status`.

## Conceito (Aprenda antes de codar)
Agrupar transações por estado (`PAGO`, `PENDENTE`, `CANCELADO`) é uma das consultas mais frequentes em sistemas financeiros e e-commerces para monitorar conversão e inadimplência.

## O que fazer
1. Abra o arquivo `exercicio30.sql`.
2. Consulte `status`, `COUNT(*)` como `qtd_pedidos` e `SUM(total)` como `valor_total` da tabela `pedidos`.
3. Agrupe por `status` e ordene por `valor_total DESC`.

## Dica
Use `GROUP BY status ORDER BY valor_total DESC;`.

## Resultado esperado
```text
status    | qtd_pedidos | valor_total
----------+-------------+------------
PAGO      | 4           | 6540
PENDENTE  | 1           | 1850
CANCELADO | 1           | 260
(3 linhas)
```
