# Exercício 18 — Fallback Padrão ANSI com COALESCE

> **Missão 3 — Funções Oracle**

## Objetivo

Utilizar `COALESCE` para retornar o primeiro valor não-nulo entre múltiplas expressões.

## Conceito (Aprenda antes de codar)

Enquanto `NVL` aceita apenas 2 argumentos e é exclusiva do Oracle, a função **`COALESCE(a, b, c, ...)`** segue o padrão ANSI SQL e aceita **dois ou mais argumentos**, retornando o primeiro que não for `NULL`.

Além disso, no Oracle `COALESCE` faz *short-circuit evaluation* (para de avaliar assim que encontra o primeiro valor não-nulo).

## O que fazer

1. Consulte `nome` e `COALESCE(email, cidade, 'Sem contato')` com alias `contato_principal` na tabela `clientes`.

## Dica

Para `Diego Rocha`, como `email` é `NULL`, `COALESCE` avançará automaticamente para `cidade` (`São Paulo`).

## Resultado esperado

6 linhas onde `Diego Rocha` tem `contato_principal` igual a `São Paulo` e os demais mantêm seus e-mails.
