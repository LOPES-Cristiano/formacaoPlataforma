# Exercício 43 — Inserindo Registros com INSERT INTO

> **Missão 6 — DDL Oracle, VARCHAR2/NUMBER & Sequences**

## Objetivo

Inserir um novo cliente na tabela `clientes` e confirmar a inclusão com um `SELECT` logo em seguida.

## Conceito (Aprenda antes de codar)

O comando DML **`INSERT INTO`** grava novas linhas em uma tabela. Sempre liste explicitamente as colunas antes de `VALUES` para proteger o script contra futuras alterações na tabela.

Em Oracle, lembre-se também de que comandos DML só se tornam permanentes para outras sessões após um `COMMIT;`.

## O que fazer

1. Insira na tabela `clientes` o registro: `id = 7`, `nome = 'Gabriel Martins'`, `email = 'gabriel@email.com'`, `cidade = 'Porto Alegre'`, `estado = 'RS'`, `ativo = 1`, `data_cadastro = '2025-05-20'`.
2. Em seguida, execute um `SELECT * FROM clientes WHERE id = 7;` para conferir o dado gravado.

## Dica

Você pode escrever dois comandos SQL no mesmo arquivo separados por ponto e vírgula (`;`).

## Resultado esperado

Confirmação de `1 linha inserida em 'clientes'` seguida pela tabela exibindo o cliente `Gabriel Martins`.
