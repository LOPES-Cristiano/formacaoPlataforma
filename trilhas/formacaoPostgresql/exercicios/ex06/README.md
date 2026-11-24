# Exercício 06 — Valor Total em Estoque por Produto

## Objetivo
Multiplicar duas colunas numéricas para calcular o capital imobilizado em estoque de cada item.

## Conceito (Aprenda antes de codar)
Além de operar colunas com constantes, você pode combinar colunas entre si na mesma linha (por exemplo, `preco * estoque`). No PostgreSQL, tipos numéricos exatos como `NUMERIC` evitam erros de arredondamento em valores monetários.

## O que fazer
1. Abra o arquivo `exercicio06.sql`.
2. Consulte `nome`, `preco`, `estoque` e `preco * estoque` com o alias `valor_em_estoque` da tabela `produtos`.
3. Execute e observe que o item sem estoque resulta em `0`.

## Dica
Use `preco * estoque AS valor_em_estoque` na cláusula `SELECT`.

## Resultado esperado
```text
nome               | preco | estoque | valor_em_estoque
-------------------+-------+---------+-----------------
Notebook Pro       | 4500  | 12      | 54000
Mouse Gamer        | 180   | 45      | 8100
Teclado Mecânico   | 390   | 20      | 7800
Monitor 27 4K      | 1850  | 8       | 14800
Cadeira Ergonômica | 1290  | 5       | 6450
Headset USB        | 260   | 0       | 0
(6 linhas)
```
