# Exercício 19 — Medindo Tamanho de Strings com LENGTH

## Objetivo
Calcular a quantidade de caracteres de cada nome de produto e ordenar do maior para o menor.

## Conceito (Aprenda antes de codar)
No PostgreSQL, `LENGTH(texto)` (ou `CHAR_LENGTH(texto)`) retorna o número de caracteres UTF-8 de uma string — útil para auditoria de dados, validações de layout e detecção de anomalias.

## O que fazer
1. Abra o arquivo `exercicio19.sql`.
2. Consulte `nome` e `LENGTH(nome)` como `tamanho_nome` da tabela `produtos`.
3. Ordene o resultado por `tamanho_nome DESC`.

## Dica
Você pode referenciar o alias `tamanho_nome` na cláusula `ORDER BY`.

## Resultado esperado
```text
nome               | tamanho_nome
-------------------+-------------
Cadeira Ergonômica | 18
Teclado Mecânico   | 16
Monitor 27 4K      | 13
Notebook Pro       | 12
Mouse Gamer        | 11
Headset USB        | 11
(6 linhas)
```
