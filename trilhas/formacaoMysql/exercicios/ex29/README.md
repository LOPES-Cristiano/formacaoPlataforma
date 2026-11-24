# Exercício 29 — Relatório de pedidos por status

## Objetivo
Consolidar a quantidade de pedidos e a soma dos valores agrupados por `status`.

## Conceito (Aprenda antes de codar)
Combinar `COUNT(*)` e `SUM(coluna)` com `GROUP BY` é o padrão clássico para painéis de acompanhamento de vendas e operações.

## O que fazer
1. Selecione `status`, `COUNT(*) AS qtd_pedidos` e `SUM(total) AS valor_total` da tabela `pedidos`.
2. Agrupe por `status` usando `GROUP BY status`.
3. Ordene por `valor_total DESC`.

## Dica
Esse tipo de consulta alimenta diretamente gráficos de barras ou pizza em dashboards executivos.

## Resultado esperado
```text
status    | qtd_pedidos | valor_total
----------+-------------+------------
PAGO      | 4           | 6540       
PENDENTE  | 1           | 1850       
CANCELADO | 1           | 260        
(3 linhas)
```
