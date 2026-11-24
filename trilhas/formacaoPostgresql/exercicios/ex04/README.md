# Exercício 04 — Eliminando Duplicidades com DISTINCT

## Objetivo
Listar combinações únicas de cidade e estado cadastradas na base de clientes.

## Conceito (Aprenda antes de codar)
A cláusula `SELECT DISTINCT` remove linhas duplicadas do conjunto de resultados. Quando aplicada a múltiplas colunas, o PostgreSQL considera a combinação completa dos valores listados para determinar unicidade.

## O que fazer
1. Abra o arquivo `exercicio04.sql`.
2. Liste os valores distintos de `cidade` e `estado` na tabela `clientes`.
3. Verifique que cidades repetidas (como São Paulo e Curitiba) aparecem apenas uma vez.

## Dica
Posicione `DISTINCT` imediatamente após `SELECT`: `SELECT DISTINCT cidade, estado FROM clientes;`.

## Resultado esperado
```text
cidade         | estado
---------------+-------
São Paulo      | SP
Curitiba       | PR
Belo Horizonte | MG
Rio de Janeiro | RJ
(4 linhas)
```
