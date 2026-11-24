# Exercício 03 — Renomeando Colunas com Aliases (AS)

## Objetivo
Aplicar apelidos semânticos às colunas retornadas usando a palavra-chave `AS`.

## Conceito (Aprenda antes de codar)
Aliases (`AS`) permitem dar nomes mais claros e padronizados (geralmente em `snake_case` no PostgreSQL) para colunas e expressões no resultado da consulta, sem alterar o esquema físico da tabela.

## O que fazer
1. Abra o arquivo `exercicio03.sql`.
2. Consulte a tabela `produtos` retornando `nome` como `produto` e `preco` como `valor_unitario`.
3. Execute e confira os novos cabeçalhos na tabela de saída.

## Dica
Use a sintaxe `SELECT nome AS produto, preco AS valor_unitario FROM produtos;`.

## Resultado esperado
```text
produto            | valor_unitario
-------------------+---------------
Notebook Pro       | 4500
Mouse Gamer        | 180
Teclado Mecânico   | 390
Monitor 27 4K      | 1850
Cadeira Ergonômica | 1290
Headset USB        | 260
(6 linhas)
```
