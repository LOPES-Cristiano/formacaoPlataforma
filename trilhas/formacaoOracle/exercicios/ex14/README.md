# Exercício 14 — Encontrando Valores Ausentes com IS NULL

> **Missão 2 — Filtros, ROWNUM & FETCH FIRST**

## Objetivo

Identificar clientes que não possuem e-mail cadastrado utilizando `IS NULL`.

## Conceito (Aprenda antes de codar)

Em bancos relacionais — e especialmente no Oracle — **`NULL` representa ausência de valor** (desconhecido), não sendo igual a zero nem a espaço em branco.

Por isso, `email = NULL` **nunca** retorna verdadeiro! Para testar nulos corretamente, use sempre:
- **`IS NULL`**: quando o valor está ausente.
- **`IS NOT NULL`**: quando o valor está preenchido.

## O que fazer

1. Consulte `id`, `nome`, `email` e `cidade` na tabela `clientes`.
2. Filtre apenas os clientes onde `email IS NULL`.

## Dica

Nunca escreva `= NULL`; escreva `WHERE email IS NULL;`.

## Resultado esperado

1 linha: `Diego Rocha` (id 4, email NULL, São Paulo).
