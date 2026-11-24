# Exercício 27 — Extremos da Folha Salarial com MIN e MAX

> **Missão 4 — Agregações & Relatórios Corporativos**

## Objetivo

Apurar o menor salário (`MIN`), o maior salário (`MAX`) e a média salarial (`AVG`) da empresa.

## Conceito (Aprenda antes de codar)

**`MIN(coluna)`** e **`MAX(coluna)`** identificam o menor e o maior valor em um conjunto de dados. No Oracle, essas funções funcionam com números, datas e até strings (em ordem alfabética).

## O que fazer

1. Consulte a tabela `funcionarios`.
2. Retorne `MIN(salario)` como `menor_salario`, `MAX(salario)` como `maior_salario` e `AVG(salario)` como `media_salarial`.

## Dica

Todas as três funções de agregação ficam na mesma cláusula `SELECT`, separadas por vírgula.

## Resultado esperado

1 linha com `menor_salario` = `8500`, `maior_salario` = `12500` e `media_salarial` = `10200`.
