# Exercício 29 — Agrupando Produtos por Categoria (GROUP BY)

## Objetivo
Calcular a quantidade de itens e o preço médio para cada categoria do catálogo.

## Conceito (Aprenda antes de codar)
A cláusula `GROUP BY` particiona as linhas em grupos com base em uma ou mais colunas. Toda coluna listada no `SELECT` que não esteja dentro de uma função de agregação deve aparecer no `GROUP BY`.

## O que fazer
1. Abra o arquivo `exercicio29.sql`.
2. Consulte `categoria`, `COUNT(*)` como `qtd_produtos` e `AVG(preco)` como `preco_medio` da tabela `produtos`.
3. Agrupe por `categoria` e ordene por `preco_medio DESC`.

## Dica
Use `GROUP BY categoria ORDER BY preco_medio DESC;`.

## Resultado esperado
```text
categoria   | qtd_produtos | preco_medio
------------+--------------+------------
Informática | 2            | 3175
Móveis      | 1            | 1290
Periféricos | 2            | 285
Áudio       | 1            | 260
(4 linhas)
```
