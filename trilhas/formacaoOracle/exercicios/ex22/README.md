# Exercício 22 — Arredondamento Numérico com ROUND na DUAL

> **Missão 3 — Funções Oracle**

## Objetivo

Praticar o arredondamento de números decimais com a função `ROUND(numero, casas)` utilizando a tabela `DUAL`.

## Conceito (Aprenda antes de codar)

A função **`ROUND(n, d)`** arredonda o número `n` para `d` casas decimais. Se `d` for `0` (ou omitido), arredonda para o número inteiro mais próximo.

```sql
SELECT ROUND(45.926, 2) AS duas_casas, ROUND(45.926, 0) AS inteiro FROM dual;
```

## O que fazer

1. Utilizando `FROM dual`, calcule `ROUND(1234.5678, 2)` com alias `duas_casas`.
2. Na mesma consulta, calcule `ROUND(1234.5678, 0)` com alias `inteiro`.

## Dica

Não se esqueça do `FROM dual;` obrigatório no Oracle.

## Resultado esperado

1 linha com `duas_casas` = `1234.57` e `inteiro` = `1235`.
