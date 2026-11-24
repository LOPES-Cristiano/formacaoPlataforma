# Exercício 40 — Receita por Categoria de Produto (JOIN + Agregação)

## Objetivo
Agregar os itens vendidos por categoria de produto para descobrir qual segmento gera mais receita.

## Conceito (Aprenda antes de codar)
Relatórios de BI em PostgreSQL frequentemente cruzam tabelas de fatos (`itens_pedido`) com tabelas de dimensão (`produtos`) e agregam métricas por categoria.

## O que fazer
1. Abra o arquivo `exercicio40.sql`.
2. Una `itens_pedido ip` com `produtos pr` em `ip.produto_id = pr.id`.
3. Retorne `pr.categoria`, `COUNT(ip.id) AS itens_vendidos` e `SUM(ip.preco_unitario) AS receita_categoria`, agrupando por `pr.categoria` e ordenando por `receita_categoria DESC`.

## Dica
Use `GROUP BY pr.categoria ORDER BY receita_categoria DESC;`.

## Resultado esperado
```text
categoria   | itens_vendidos | receita_categoria
------------+----------------+------------------
Informática | 2              | 6350
Móveis      | 1              | 1290
Periféricos | 3              | 750
(3 linhas)
```
