# Exercício 26 — Faturamento Total e Ticket Médio com SUM e AVG

> **Missão 4 — Agregações & Relatórios Corporativos**

## Objetivo

Calcular o faturamento total (`SUM`) e o ticket médio (`AVG`) considerando apenas pedidos com status `'PAGO'`.

## Conceito (Aprenda antes de codar)

As funções **`SUM(coluna)`** (soma) e **`AVG(coluna)`** (média aritmética) são a base de KPIs financeiros no Oracle.

Quando combinadas com `WHERE`, o banco filtra as linhas **antes** de calcular a agregação.

## O que fazer

1. Consulte a tabela `pedidos`.
2. Filtre apenas registros onde `status = 'PAGO'`.
3. Retorne `SUM(total)` como `faturamento_total` e `AVG(total)` como `ticket_medio`.

## Dica

A cláusula `WHERE status = 'PAGO'` garante que pedidos pendentes ou cancelados não entrem na receita.

## Resultado esperado

1 linha com `faturamento_total` = `6540` e `ticket_medio` = `1635`.
