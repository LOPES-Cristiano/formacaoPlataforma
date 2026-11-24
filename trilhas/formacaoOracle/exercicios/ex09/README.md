# Exercício 09 — Filtrando Registros com WHERE

> **Missão 2 — Filtros, ROWNUM & FETCH FIRST**

## Objetivo

Filtrar os clientes que moram no estado de São Paulo (`'SP'`) utilizando a cláusula `WHERE`.

## Conceito (Aprenda antes de codar)

A cláusula **`WHERE`** restringe quais linhas serão retornadas pela consulta, avaliando uma condição lógica linha a linha.

No Oracle, comparações de texto com `=` são **sensíveis a maiúsculas e minúsculas** (case-sensitive), portanto `'SP'` é diferente de `'sp'`.

```sql
SELECT nome, cidade FROM clientes WHERE estado = 'SP';
```

## O que fazer

1. Consulte `nome`, `cidade` e `estado` na tabela `clientes`.
2. Filtre apenas os registros onde `estado = 'SP'`.

## Dica

A cláusula `WHERE` vem sempre logo após o `FROM`.

## Resultado esperado

2 linhas: `Ana Silva` (São Paulo, SP) e `Diego Rocha` (São Paulo, SP).
