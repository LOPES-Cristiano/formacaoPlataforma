# Exercício 13 — Filtrando Intervalos com BETWEEN

## Objetivo
Selecionar pedidos cujo valor total esteja dentro de uma faixa inclusiva usando `BETWEEN`.

## Conceito (Aprenda antes de codar)
O operador `BETWEEN inicio AND fim` verifica se um valor está dentro do intervalo fechado `[inicio, fim]` (ou seja, inclui ambos os extremos). Funciona tanto para números quanto para datas no PostgreSQL.

## O que fazer
1. Abra o arquivo `exercicio13.sql`.
2. Consulte `id`, `data_pedido`, `status` e `total` da tabela `pedidos` onde `total` esteja entre `300` e `2000`.
3. Execute e confira os 3 pedidos dentro dessa faixa.

## Dica
Escreva `WHERE total BETWEEN 300 AND 2000;`.

## Resultado esperado
```text
id  | data_pedido | status   | total
----+-------------+----------+------
102 | 2025-05-03  | PAGO     | 390
103 | 2025-05-10  | PENDENTE | 1850
104 | 2025-05-12  | PAGO     | 1290
(3 linhas)
```
