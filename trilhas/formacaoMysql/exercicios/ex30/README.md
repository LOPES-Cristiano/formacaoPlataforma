# Exercício 30 — Análise de catálogo por categoria de produto

## Objetivo
Calcular quantidade de itens, preço médio e soma do estoque para cada `categoria` de `produtos`.

## Conceito (Aprenda antes de codar)
Em um mesmo `GROUP BY`, podemos extrair diferentes dimensões agregadas (volume, preço médio e estoque total) para comparar o desempenho de cada categoria.

## O que fazer
1. Selecione `categoria`, `COUNT(*) AS qtd_produtos`, `AVG(preco) AS preco_medio` e `SUM(estoque) AS total_estoque`.
2. Consulte a tabela `produtos` e agrupe por `categoria`.
3. Execute e compare os números de cada categoria.

## Dica
Note como `Informática` tem o maior preço médio, enquanto `Periféricos` concentra o maior volume em estoque.

## Resultado esperado
```text
categoria   | qtd_produtos | preco_medio | total_estoque
------------+--------------+-------------+--------------
Informática | 2            | 3175        | 20           
Periféricos | 2            | 285         | 65           
Móveis      | 1            | 1290        | 5            
Áudio       | 1            | 260         | 0            
(4 linhas)
```
