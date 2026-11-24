# Exercício 23 — Calculando Salário Diário Arredondado com ROUND

> **Missão 3 — Funções Oracle**

## Objetivo

Combinar divisão aritmética e `ROUND` para exibir o valor diário (base 30 dias) do salário de cada funcionário.

## Conceito (Aprenda antes de codar)

Funções escalares do Oracle podem receber expressões aritméticas como argumento. Por exemplo, dividir o salário mensal por 30 pode gerar dízimas periódicas (`8500 / 30 = 283.3333...`), que ficam limpas ao envolver a expressão com `ROUND(..., 2)`.

## O que fazer

1. Consulte `nome`, `salario` e `ROUND(salario / 30, 2)` com alias `salario_diario` na tabela `funcionarios`.
2. Ordene por `salario DESC`.

## Dica

Passe a expressão `salario / 30` como primeiro argumento da função `ROUND`.

## Resultado esperado

6 linhas ordenadas do maior salário para o menor, com `salario_diario` arredondado em 2 casas (ex.: `Rafael Nunes` = `416.67`).
