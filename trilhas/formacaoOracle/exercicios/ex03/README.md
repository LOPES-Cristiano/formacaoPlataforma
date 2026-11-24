# Exercício 03 — Listando Todos os Clientes

> **Missão 1 — Fundamentos Oracle SQL & DUAL**

## Objetivo

Consultar todos os registros e colunas da tabela `clientes` usando `SELECT *`.

## Conceito (Aprenda antes de codar)

A cláusula `SELECT *` solicita ao Oracle todas as colunas definidas na tabela especificada em `FROM`.

É muito útil em exploração inicial de dados (ad-hoc) para conhecer a estrutura da tabela `clientes` (`id`, `nome`, `email`, `cidade`, `estado`, `ativo`, `data_cadastro`). Em código de produção, porém, prefira sempre listar as colunas explicitamente.

## O que fazer

1. Consulte todas as colunas e linhas da tabela `clientes`.
2. Execute a query para inspecionar os 6 clientes pré-cadastrados no ambiente.

## Dica

A estrutura básica é `SELECT * FROM nome_da_tabela;`.

## Resultado esperado

6 linhas listando os clientes de `Ana Silva` (id 1) até `Felipe Lima` (id 6), incluindo o cliente `Diego Rocha` que possui `email` igual a `NULL`.
