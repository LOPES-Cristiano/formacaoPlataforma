# Exercício 02 — Data e Hora do Servidor com SYSDATE e SYSTIMESTAMP

> **Missão 1 — Fundamentos Oracle SQL & DUAL**

## Objetivo

Consultar a data e o timestamp atuais do servidor Oracle utilizando `SYSDATE` e `SYSTIMESTAMP` na tabela `DUAL`.

## Conceito (Aprenda antes de codar)

No Oracle Database, as pseudocolunas/funções **`SYSDATE`** e **`SYSTIMESTAMP`** retornam a data e hora do sistema operacional onde o banco está rodando:

- `SYSDATE`: retorna a data atual do servidor (sem parênteses!).
- `SYSTIMESTAMP`: retorna data e hora completa com precisão de timestamp.

Assim como qualquer expressão avulsa no Oracle, consultamos ambas usando `FROM dual`.

## O que fazer

1. Selecione `SYSDATE` com o alias `data_atual`.
2. Selecione `SYSTIMESTAMP` com o alias `timestamp_atual` na mesma consulta.
3. Use `FROM dual`.

## Dica

Em Oracle SQL, `SYSDATE` e `SYSTIMESTAMP` não levam parênteses `()`.

## Resultado esperado

1 linha com duas colunas: `data_atual` (ex.: `2025-05-20`) e `timestamp_atual` (ex.: `2025-05-20 12:00:00`).
