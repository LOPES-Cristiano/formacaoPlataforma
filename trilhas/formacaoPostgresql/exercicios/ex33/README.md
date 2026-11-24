# Exercício 33 — Relacionando Clientes e Pedidos com INNER JOIN

## Objetivo
Unir as tabelas `clientes` e `pedidos` através da chave estrangeira `cliente_id`.

## Conceito (Aprenda antes de codar)
O `INNER JOIN` combina linhas de duas tabelas sempre que a condição `ON` (geralmente `pk = fk`) for satisfeita. Usar aliases curtos (`c` para `clientes`, `p` para `pedidos`) torna a consulta limpa e evita ambiguidade de nomes de colunas.

## O que fazer
1. Abra o arquivo `exercicio33.sql`.
2. Faça um `INNER JOIN` entre `clientes c` e `pedidos p` usando `ON c.id = p.cliente_id`.
3. Retorne `c.nome`, `p.id AS pedido_id`, `p.data_pedido` e `p.total`.

## Dica
Qualifique sempre as colunas com o alias da tabela (`c.nome`, `p.id`).

## Resultado esperado
```text
nome         | pedido_id | data_pedido | total
-------------+-----------+-------------+------
Ana Silva    | 101       | 2025-05-01  | 4680
Ana Silva    | 103       | 2025-05-10  | 1850
Bruno Costa  | 102       | 2025-05-03  | 390
Bruno Costa  | 106       | 2025-05-20  | 180
Carla Mendes | 104       | 2025-05-12  | 1290
Elena Souza  | 105       | 2025-05-15  | 260
(6 linhas)
```
