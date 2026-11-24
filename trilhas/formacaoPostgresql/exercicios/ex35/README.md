# Exercício 35 — Preservando Todos os Clientes com LEFT JOIN

## Objetivo
Listar todos os clientes da base, incluindo aqueles que ainda não realizaram nenhum pedido.

## Conceito (Aprenda antes de codar)
Diferente do `INNER JOIN`, o `LEFT JOIN` mantém **todas** as linhas da tabela à esquerda (`clientes`), preenchendo com `NULL` as colunas da tabela à direita (`pedidos`) quando não houver correspondência.

## O que fazer
1. Abra o arquivo `exercicio35.sql`.
2. Faça um `LEFT JOIN` de `clientes c` com `pedidos p` em `c.id = p.cliente_id`.
3. Retorne `c.nome`, `c.cidade`, `p.id AS pedido_id` e `p.total`.

## Dica
Troque `INNER JOIN` por `LEFT JOIN` e observe as linhas com `NULL` para Diego Rocha e Felipe Lima.

## Resultado esperado
```text
nome         | cidade         | pedido_id | total
-------------+----------------+-----------+------
Ana Silva    | São Paulo      | 101       | 4680
Ana Silva    | São Paulo      | 103       | 1850
Bruno Costa  | Curitiba       | 102       | 390
Bruno Costa  | Curitiba       | 106       | 180
Carla Mendes | Belo Horizonte | 104       | 1290
Diego Rocha  | São Paulo      | NULL      | NULL
Elena Souza  | Rio de Janeiro | 105       | 260
Felipe Lima  | Curitiba       | NULL      | NULL
(8 linhas)
```
