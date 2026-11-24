# Exercício 25 — Contar registros com COUNT(*)

## Objetivo
Descobrir a quantidade total de clientes cadastrados na tabela `clientes`.

## Conceito (Aprenda antes de codar)
Funções de agregação resumem várias linhas em um único valor. `COUNT(*)` conta todas as linhas da tabela (incluindo aquelas com colunas `NULL`), enquanto `COUNT(coluna)` ignora valores nulos.

## O que fazer
1. Use `COUNT(*)` com o alias `total_clientes`.
2. Aponte a consulta para a tabela `clientes`.
3. Execute e confirme o total de 6 registros.

## Dica
Se você trocar `COUNT(*)` por `COUNT(email)`, o resultado cairá para 5, pois um cliente tem `email` nulo.

## Resultado esperado
```text
total_clientes
--------------
6             
(1 linha)
```
