# Exercício 12 — Filtrando Listas de Valores com IN

> **Missão 2 — Filtros, ROWNUM & FETCH FIRST**

## Objetivo

Selecionar pedidos com status `'PAGO'` ou `'PENDENTE'` utilizando o operador `IN`.

## Conceito (Aprenda antes de codar)

Em vez de encadear vários `OR` (`status = 'PAGO' OR status = 'PENDENTE'`), o operador **`IN (...)`** compara a coluna contra uma lista explícita de valores.

```sql
SELECT id, status, total FROM pedidos WHERE status IN ('PAGO', 'PENDENTE');
```

Você também pode usar `NOT IN (...)` para excluir valores específicos.

## O que fazer

1. Consulte `id`, `cliente_id`, `status` e `total` na tabela `pedidos`.
2. Filtre apenas os pedidos cujo `status` esteja em `('PAGO', 'PENDENTE')`.

## Dica

Cada valor textual dentro de `IN (...)` deve estar entre aspas simples e separado por vírgula.

## Resultado esperado

5 linhas (todos os pedidos, exceto o pedido `105` que está `CANCELADO`).
