# Exercício 28 — Extremos Salariais com MIN, MAX e AVG

## Objetivo
Obter o piso, o teto e a média salarial da empresa em uma única consulta agregada.

## Conceito (Aprenda antes de codar)
`MIN()` e `MAX()` encontram o menor e o maior valor de um conjunto. Combinadas com `AVG()` e `COUNT(*)`, fornecem um resumo estatístico instantâneo de qualquer tabela numérica no PostgreSQL.

## O que fazer
1. Abra o arquivo `exercicio28.sql`.
2. Consulte `MIN(salario)` como `menor_salario`, `MAX(salario)` como `maior_salario` e `AVG(salario)` como `media_salarial` da tabela `funcionarios`.
3. Execute e analise a dispersão salarial.

## Dica
Basta listar as três funções agregadas separadas por vírgula no `SELECT`.

## Resultado esperado
```text
menor_salario | maior_salario | media_salarial
--------------+---------------+---------------
8500          | 12500         | 10200
(1 linha)
```
