# Exercício 07 — Data e Hora Atual no PostgreSQL (CURRENT_DATE e NOW)

## Objetivo
Utilizar funções temporais nativas do PostgreSQL sem precisar referenciar uma tabela.

## Conceito (Aprenda antes de codar)
Diferente do Oracle (que exige `FROM DUAL`), no **PostgreSQL** você pode executar `SELECT` diretamente com expressões e funções de sistema, como `CURRENT_DATE` (data atual) e `NOW()` ou `CURRENT_TIMESTAMP` (data e hora da transação).

## O que fazer
1. Abra o arquivo `exercicio07.sql`.
2. Escreva um `SELECT` sem cláusula `FROM` retornando `CURRENT_DATE` como `data_atual` e `NOW()` como `data_hora_atual`.
3. Execute e observe o retorno gerado pelo simulador.

## Dica
Use `SELECT CURRENT_DATE AS data_atual, NOW() AS data_hora_atual;`.

## Resultado esperado
```text
data_atual | data_hora_atual
-----------+--------------------
2025-05-20 | 2025-05-20 12:00:00
(1 linha)
```
