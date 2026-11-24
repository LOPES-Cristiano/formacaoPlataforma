# Exercício 44 — Removendo Registros com DELETE e WHERE

## Objetivo
Excluir pedidos cancelados da tabela `pedidos` e verificar os registros restantes.

## Conceito (Aprenda antes de codar)
Assim como o `UPDATE`, o `DELETE FROM tabela WHERE condicao` deve sempre carregar um critério preciso. Em sistemas reais com PostgreSQL, também é comum usar *soft delete* (`ativo = false` ou `deleted_at`) quando há necessidade de auditoria.

## O que fazer
1. Abra o arquivo `exercicio44.sql`.
2. Remova da tabela `pedidos` os registros onde `status = 'CANCELADO'`.
3. Liste `id`, `status` e `total` de `pedidos` para confirmar que restaram 5 pedidos.

## Dica
Execute `DELETE FROM pedidos WHERE status = 'CANCELADO';` e depois `SELECT id, status, total FROM pedidos;`.

## Resultado esperado
```text
1 linha removida de 'pedidos'.

id  | status   | total
----+----------+------
101 | PAGO     | 4680
102 | PAGO     | 390
103 | PENDENTE | 1850
104 | PAGO     | 1290
106 | PAGO     | 180
(5 linhas)
```
