# Exercício 14 — Lidando com Valores Nulos (IS NULL e IS NOT NULL)

## Objetivo
Identificar registros com campos ausentes usando `IS NULL`, respeitando a lógica de três valores do SQL.

## Conceito (Aprenda antes de codar)
No PostgreSQL, `NULL` representa ausência de valor — não é igual a zero nem a string vazia. Por isso, `email = NULL` nunca retorna verdadeiro; sempre utilize `IS NULL` ou `IS NOT NULL`.

## O que fazer
1. Abra o arquivo `exercicio14.sql`.
2. Consulte `id`, `nome` e `cidade` da tabela `clientes` onde `email` seja nulo (`IS NULL`).
3. Execute e confirme que `Diego Rocha` é identificado.

## Dica
Use `WHERE email IS NULL;`.

## Resultado esperado
```text
id | nome        | cidade
---+-------------+----------
4  | Diego Rocha | São Paulo
(1 linha)
```
