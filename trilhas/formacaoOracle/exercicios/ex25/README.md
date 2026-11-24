# Exercício 25 — Contando Registros com COUNT(*) e COUNT(coluna)

> **Missão 4 — Agregações & Relatórios Corporativos**

## Objetivo

Comparar a diferença entre `COUNT(*)` e `COUNT(email)` na tabela `clientes`.

## Conceito (Aprenda antes de codar)

As funções de agregação resumem múltiplas linhas em um único resultado. Uma pegadinha clássica de certificações Oracle (1Z0-071) é a diferença entre:

- **`COUNT(*)`**: conta **todas as linhas** da tabela, inclusive linhas com valores `NULL`.
- **`COUNT(coluna)`**: conta apenas as linhas onde aquela coluna **não é `NULL`**.

## O que fazer

1. Consulte a tabela `clientes`.
2. Retorne `COUNT(*)` com alias `total_clientes` e `COUNT(email)` com alias `clientes_com_email`.

## Dica

Como `Diego Rocha` tem `email = NULL`, `COUNT(email)` retornará 1 unidade a menos que `COUNT(*)`.

## Resultado esperado

1 linha com `total_clientes` = `6` e `clientes_com_email` = `5`.
