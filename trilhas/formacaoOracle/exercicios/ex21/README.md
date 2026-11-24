# Exercício 21 — Concatenando Colunas com CONCAT

> **Missão 3 — Funções Oracle**

## Objetivo

Unir nome e cidade dos clientes em uma única coluna formatada usando a função `CONCAT`.

## Conceito (Aprenda antes de codar)

Para combinar textos e colunas em uma única string de saída, o Oracle oferece a função **`CONCAT`** (e também o operador `||`).

```sql
SELECT CONCAT(nome, ' - ', cidade) AS cliente_local FROM clientes;
```

*(Curiosidade Oracle: na função `CONCAT(a, b)` nativa do Oracle, são aceitos 2 argumentos por chamada, podendo ser aninhados ou substituídos pelo operador `||`.)*

## O que fazer

1. Consulte a tabela `clientes`.
2. Crie a coluna `cliente_local` usando `CONCAT(nome, ' - ', cidade)`.

## Dica

Inclua o separador `' - '` entre `nome` e `cidade`.

## Resultado esperado

6 linhas formatadas como `Ana Silva - São Paulo`, `Bruno Costa - Curitiba`, etc.
