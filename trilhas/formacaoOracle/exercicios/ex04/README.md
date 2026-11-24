# Exercício 04 — Projetando Colunas Específicas de Produtos

> **Missão 1 — Fundamentos Oracle SQL & DUAL**

## Objetivo

Selecionar apenas as colunas necessárias (`nome`, `categoria` e `preco`) da tabela `produtos`.

## Conceito (Aprenda antes de codar)

Em bancos Oracle corporativos, tabelas podem ter dezenas de colunas. Selecionar apenas o necessário — operação chamada de **projeção** — reduz tráfego de rede, consumo de memória e melhora a legibilidade da consulta.

```sql
SELECT coluna1, coluna2 FROM tabela;
```

## O que fazer

1. Consulte a tabela `produtos`.
2. Retorne apenas as colunas `nome`, `categoria` e `preco`, nessa ordem.

## Dica

Separe os nomes das colunas por vírgula logo após o `SELECT`.

## Resultado esperado

6 linhas com apenas 3 colunas (`nome`, `categoria`, `preco`), exibindo desde `Notebook Pro` (4500) até `Headset USB` (260).
