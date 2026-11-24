# Exercício 20 — Medindo o Comprimento de Strings com LENGTH

> **Missão 3 — Funções Oracle**

## Objetivo

Descobrir quantos caracteres cada nome de produto possui utilizando `LENGTH` e ordenar do maior para o menor.

## Conceito (Aprenda antes de codar)

A função **`LENGTH(texto)`** retorna a quantidade de caracteres de uma string (`VARCHAR2` ou `CHAR`) no Oracle.

É muito usada em auditorias de qualidade de dados (por exemplo, validar CPFs, CEPs ou nomes muito curtos/longos).

## O que fazer

1. Consulte `nome` e `LENGTH(nome)` com alias `tamanho_nome` na tabela `produtos`.
2. Ordene o resultado por `tamanho_nome DESC`.

## Dica

Você pode referenciar o alias `tamanho_nome` diretamente no `ORDER BY`.

## Resultado esperado

6 linhas ordenadas do maior nome (`Cadeira Ergonômica`, 18 caracteres) até o menor (`Mouse Gamer` e `Headset USB`, 11 caracteres).
