# Exercício 25 — Contando Registros com COUNT(*) vs COUNT(coluna)

## Objetivo
Entender a diferença crítica entre `COUNT(*)` e `COUNT(email)` na presença de valores nulos.

## Conceito (Aprenda antes de codar)
No PostgreSQL, `COUNT(*)` conta todas as linhas da tabela (incluindo nulos), enquanto `COUNT(coluna)` conta apenas as linhas onde aquela coluna **não é `NULL`**. Essa diferença é fundamental para auditorias de qualidade de dados.

## O que fazer
1. Abra o arquivo `exercicio25.sql`.
2. Consulte `COUNT(*)` como `total_clientes` e `COUNT(email)` como `clientes_com_email` na tabela `clientes`.
3. Execute e compare os dois números (6 vs 5).

## Dica
Use `SELECT COUNT(*) AS total_clientes, COUNT(email) AS clientes_com_email FROM clientes;`.

## Resultado esperado
```text
total_clientes | clientes_com_email
---------------+-------------------
6              | 5
(1 linha)
```
