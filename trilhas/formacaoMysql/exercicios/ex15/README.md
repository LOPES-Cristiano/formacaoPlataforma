# Exercício 15 — Identificar valores ausentes com IS NULL

## Objetivo
Localizar clientes cadastrados que ainda não possuem endereço de e-mail preenchido.

## Conceito (Aprenda antes de codar)
Em SQL, `NULL` representa a ausência de valor e não pode ser comparado com `=`. Para testar valores nulos, utilize sempre `IS NULL` ou `IS NOT NULL`.

## O que fazer
1. Selecione `id`, `nome` e `email` da tabela `clientes`.
2. Filtre os registros sem e-mail usando `WHERE email IS NULL`.
3. Execute e identifique o cliente com cadastro incompleto.

## Dica
Escrever `WHERE email = NULL` não retorna linhas em SQL; use sempre `IS NULL`.

## Resultado esperado
```text
id | nome        | email
---+-------------+------
4  | Diego Rocha | NULL 
(1 linha)
```
