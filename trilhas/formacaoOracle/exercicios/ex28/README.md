# Exercício 28 — Agrupando Clientes por Estado com GROUP BY

> **Missão 4 — Agregações & Relatórios Corporativos**

## Objetivo

Contar quantos clientes existem em cada estado usando `GROUP BY` e ordenar do maior para o menor.

## Conceito (Aprenda antes de codar)

A cláusula **`GROUP BY`** divide as linhas da tabela em grupos lógicos com base nos valores de uma ou mais colunas, aplicando as funções de agregação separadamente para cada grupo.

**Regra de ouro do Oracle:** toda coluna presente no `SELECT` que **não** estiver dentro de uma função de agregação deve aparecer no `GROUP BY`.

## O que fazer

1. Consulte `estado` e `COUNT(*)` com alias `qtd_clientes` na tabela `clientes`.
2. Agrupe por `estado`.
3. Ordene por `qtd_clientes DESC`.

## Dica

Escreva `GROUP BY estado ORDER BY qtd_clientes DESC;` ao final da query.

## Resultado esperado

4 linhas: `SP` (2), `PR` (2), `MG` (1) e `RJ` (1).
