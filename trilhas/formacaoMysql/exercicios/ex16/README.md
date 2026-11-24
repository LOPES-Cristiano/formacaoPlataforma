# Exercício 16 — Ordenar resultados com ORDER BY e limitar com LIMIT

## Objetivo
Exibir o Top 3 dos produtos mais caros da loja, ordenados do maior preço para o menor.

## Conceito (Aprenda antes de codar)
`ORDER BY coluna DESC` ordena os resultados em ordem decrescente (`ASC` é o padrão crescente). Combinado com `LIMIT N`, permite construir rankings e paginação no MySQL.

## O que fazer
1. Selecione `nome` e `preco` da tabela `produtos`.
2. Ordene por `preco DESC` para trazer os mais caros primeiro.
3. Adicione `LIMIT 3` ao final da consulta para exibir apenas os 3 primeiros.

## Dica
A ordem correta das cláusulas no MySQL é sempre: `SELECT` → `FROM` → `WHERE` → `ORDER BY` → `LIMIT`.

## Resultado esperado
```text
nome               | preco
-------------------+------
Notebook Pro       | 4500 
Monitor 27 4K      | 1850 
Cadeira Ergonômica | 1290 
(3 linhas)
```
