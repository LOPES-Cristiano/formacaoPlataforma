# Exercício 26 — Calcular faturamento total com SUM

## Objetivo
Somar o valor total de todos os pedidos com status `'PAGO'`.

## Conceito (Aprenda antes de codar)
A função `SUM(coluna)` soma os valores numéricos das linhas que passaram pelo filtro `WHERE`, sendo essencial para KPIs financeiros.

## O que fazer
1. Selecione `SUM(total)` com o alias `faturamento_pago` da tabela `pedidos`.
2. Adicione o filtro `WHERE status = 'PAGO'`.
3. Execute e confira o faturamento consolidado.

## Dica
O filtro `WHERE` é sempre avaliado antes da agregação `SUM`, garantindo que pedidos cancelados ou pendentes não entrem na soma.

## Resultado esperado
```text
faturamento_pago
----------------
6540            
(1 linha)
```
