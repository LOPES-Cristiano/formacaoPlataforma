# Exercício 37 — Detalhamento de Itens de Pedido com Produtos

> **Missão 5 — JOINs & Consultas Multi-Tabela**

## Objetivo

Exibir o nome de cada produto vendido nos pedidos cruzando `itens_pedido` com `produtos`.

## Conceito (Aprenda antes de codar)

Em modelos de e-commerce, a tabela associativa `itens_pedido` liga `pedidos` a `produtos`. Fazer o `INNER JOIN` entre `itens_pedido` e `produtos` revela exatamente quais mercadorias compõem cada pedido.

## O que fazer

1. Una `itens_pedido i` com `produtos pr` em `ON i.produto_id = pr.id`.
2. Selecione `i.pedido_id`, `pr.nome AS produto`, `i.quantidade` e `i.preco_unitario`.
3. Ordene por `i.pedido_id ASC`.

## Dica

Use o alias `pr` para `produtos` para não confundir com `p` de `pedidos`.

## Resultado esperado

6 linhas detalhando os produtos vendidos nos pedidos 101, 102, 103, 104 e 106.
