# Exercício 34 — Pedidos Pagos com Dados do Cliente

## Objetivo
Combinar `INNER JOIN`, filtro `WHERE` e ordenação `ORDER BY` para gerar o extrato de vendas confirmadas.

## Conceito (Aprenda antes de codar)
Após o `JOIN` formar o conjunto relacional, a cláusula `WHERE` pode filtrar colunas de qualquer uma das tabelas envolvidas.

## O que fazer
1. Abra o arquivo `exercicio34.sql`.
2. Una `clientes c` e `pedidos p` via `INNER JOIN` em `c.id = p.cliente_id`.
3. Filtre `WHERE p.status = 'PAGO'`, retorne `c.nome`, `c.cidade`, `p.id AS pedido_id` e `p.total`, ordenados por `p.total DESC`.

## Dica
Use `WHERE p.status = 'PAGO' ORDER BY p.total DESC;`.

## Resultado esperado
```text
nome         | cidade         | pedido_id | total
-------------+----------------+-----------+------
Ana Silva    | São Paulo      | 101       | 4680
Carla Mendes | Belo Horizonte | 104       | 1290
Bruno Costa  | Curitiba       | 102       | 390
Bruno Costa  | Curitiba       | 106       | 180
(4 linhas)
```
