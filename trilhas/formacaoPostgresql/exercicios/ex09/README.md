# Exercício 09 — Filtrando Registros com WHERE

## Objetivo
Restringir o conjunto de resultados usando a cláusula `WHERE` com comparação exata.

## Conceito (Aprenda antes de codar)
A cláusula `WHERE` filtra linhas antes da projeção final. No PostgreSQL, strings literais devem sempre usar aspas simples (`'SP'`), enquanto aspas duplas são reservadas para identificadores (nomes de tabelas ou colunas).

## O que fazer
1. Abra o arquivo `exercicio09.sql`.
2. Liste `nome`, `cidade` e `estado` da tabela `clientes` onde `estado` seja igual a `'SP'`.
3. Execute e valide que apenas os clientes de São Paulo são retornados.

## Dica
Use `WHERE estado = 'SP'` ao final do comando `SELECT`.

## Resultado esperado
```text
nome        | cidade    | estado
------------+-----------+-------
Ana Silva   | São Paulo | SP
Diego Rocha | São Paulo | SP
(2 linhas)
```
