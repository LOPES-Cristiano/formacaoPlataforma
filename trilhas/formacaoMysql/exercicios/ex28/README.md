# Exercício 28 — Agrupar clientes por estado com GROUP BY

## Objetivo
Contar quantos clientes existem em cada estado, ordenando dos estados com mais clientes para os com menos.

## Conceito (Aprenda antes de codar)
A cláusula `GROUP BY` divide os registros em grupos que compartilham o mesmo valor em uma ou mais colunas, aplicando as funções de agregação separadamente a cada grupo.

## O que fazer
1. Selecione `estado` e `COUNT(*) AS qtd_clientes` da tabela `clientes`.
2. Agrupe os resultados com `GROUP BY estado`.
3. Ordene com `ORDER BY qtd_clientes DESC`.

## Dica
Toda coluna listada no `SELECT` que não esteja dentro de uma função de agregação deve aparecer no `GROUP BY`.

## Resultado esperado
```text
estado | qtd_clientes
-------+-------------
SP     | 2           
PR     | 2           
MG     | 1           
RJ     | 1           
(4 linhas)
```
