# Exercício 27 — Faturamento Total e Ticket Médio (SUM e AVG)

## Objetivo
Calcular a receita confirmada (`SUM`) e o ticket médio (`AVG`) apenas dos pedidos pagos.

## Conceito (Aprenda antes de codar)
As funções `SUM()` e `AVG()` agregam valores numéricos de todas as linhas que passaram pelo `WHERE`. Filtrar `status = 'PAGO'` antes de agregar garante que pedidos cancelados ou pendentes não distorçam a receita.

## O que fazer
1. Abra o arquivo `exercicio27.sql`.
2. Consulte `SUM(total)` como `faturamento_total` e `AVG(total)` como `ticket_medio` da tabela `pedidos`.
3. Filtre apenas onde `status = 'PAGO'`.

## Dica
Use `WHERE status = 'PAGO'` junto com `SUM(total)` e `AVG(total)`.

## Resultado esperado
```text
faturamento_total | ticket_medio
------------------+-------------
6540              | 1635
(1 linha)
```
