# Exercício 17 — Substituindo Nulos com COALESCE

## Objetivo
Garantir um valor padrão legível quando uma coluna for `NULL` utilizando a função ANSI `COALESCE`.

## Conceito (Aprenda antes de codar)
`COALESCE(a, b, ...)` avalia os argumentos em ordem e retorna o primeiro valor que não seja `NULL`. É a função padrão recomendada no PostgreSQL para tratar dados opcionais em relatórios e APIs.

## O que fazer
1. Abra o arquivo `exercicio17.sql`.
2. Consulte `nome` e `COALESCE(email, 'sem-email@empresa.com')` com o alias `email_contato` na tabela `clientes`.
3. Execute e observe que `Diego Rocha` passa a exibir o e-mail padrão.

## Dica
Use `SELECT nome, COALESCE(email, 'sem-email@empresa.com') AS email_contato FROM clientes;`.

## Resultado esperado
```text
nome         | email_contato
-------------+----------------------
Ana Silva    | ana@email.com
Bruno Costa  | bruno@email.com
Carla Mendes | carla@email.com
Diego Rocha  | sem-email@empresa.com
Elena Souza  | elena@email.com
Felipe Lima  | felipe@email.com
(6 linhas)
```
