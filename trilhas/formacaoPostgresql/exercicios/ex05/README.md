# Exercício 05 — Cálculos Aritméticos e Preço Promocional

## Objetivo
Realizar operações aritméticas diretamente no `SELECT` para simular um desconto de 10% no catálogo.

## Conceito (Aprenda antes de codar)
O PostgreSQL permite expressões aritméticas (`+`, `-`, `*`, `/`) diretamente na lista de projeção. Combinadas com `AS`, essas expressões criam colunas calculadas em tempo de consulta.

## O que fazer
1. Abra o arquivo `exercicio05.sql`.
2. Consulte `nome`, `preco` e uma coluna calculada `preco * 0.9` com o alias `preco_promocional` na tabela `produtos`.
3. Execute e confira os valores com 10% de desconto.

## Dica
Escreva `SELECT nome, preco, preco * 0.9 AS preco_promocional FROM produtos;`.

## Resultado esperado
```text
nome               | preco | preco_promocional
-------------------+-------+------------------
Notebook Pro       | 4500  | 4050
Mouse Gamer        | 180   | 162
Teclado Mecânico   | 390   | 351
Monitor 27 4K      | 1850  | 1665
Cadeira Ergonômica | 1290  | 1161
Headset USB        | 260   | 234
(6 linhas)
```
