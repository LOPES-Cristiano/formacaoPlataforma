# Exercício 06 — Eliminando Duplicidades com DISTINCT

> **Missão 1 — Fundamentos Oracle SQL & DUAL**

## Objetivo

Listar os estados únicos onde existem clientes cadastrados utilizando `SELECT DISTINCT`.

## Conceito (Aprenda antes de codar)

Quando uma coluna possui valores repetidos (como vários clientes em `SP` ou `PR`), a cláusula **`DISTINCT`** instrui o Oracle a remover duplicatas e retornar cada valor distinto apenas uma vez.

```sql
SELECT DISTINCT categoria FROM produtos;
```

## O que fazer

1. Consulte a coluna `estado` da tabela `clientes`.
2. Use `DISTINCT` para que cada sigla de estado apareça apenas uma vez.

## Dica

Coloque `DISTINCT` imediatamente após a palavra `SELECT`.

## Resultado esperado

4 linhas únicas contendo os estados: `SP`, `PR`, `MG` e `RJ`.
