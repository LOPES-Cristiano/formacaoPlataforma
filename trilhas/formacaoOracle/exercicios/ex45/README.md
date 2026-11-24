# Exercício 45 — Removendo Registros Específicos com DELETE FROM

> **Missão 6 — DDL Oracle, VARCHAR2/NUMBER & Sequences**

## Objetivo

Excluir os pedidos com status `'CANCELADO'` da tabela `pedidos` usando `DELETE FROM ... WHERE`.

## Conceito (Aprenda antes de codar)

O comando **`DELETE FROM tabela WHERE condicao;`** remove linhas específicas. Assim como no `UPDATE`, esquecer o `WHERE` apaga todos os registros da tabela.

No Oracle, alterações feitas por `DELETE` podem ser desfeitas com `ROLLBACK;` antes do `COMMIT;`.

## O que fazer

1. Remova da tabela `pedidos` apenas as linhas onde `status = 'CANCELADO'`.
2. Em seguida, consulte `id`, `status` e `total` de `pedidos` para confirmar que restaram 5 registros.

## Dica

Use `DELETE FROM pedidos WHERE status = 'CANCELADO';` seguido pelo `SELECT`.

## Resultado esperado

Confirmação de `1 linha removida de 'pedidos'` (o pedido 105) e exibição dos 5 pedidos restantes.
