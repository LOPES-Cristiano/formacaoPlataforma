# Exercício 19 — Padronizando Textos com UPPER e LOWER

> **Missão 3 — Funções Oracle**

## Objetivo

Converter nomes de funcionários para maiúsculas (`UPPER`) e cargos para minúsculas (`LOWER`).

## Conceito (Aprenda antes de codar)

As funções de caractere **`UPPER(texto)`** e **`LOWER(texto)`** são essenciais no Oracle tanto para formatação de relatórios quanto para buscas case-insensitive (ex.: `WHERE UPPER(nome) = 'ANA SILVA'`).

```sql
SELECT UPPER(nome) AS nome_maiusculo, LOWER(cargo) AS cargo_minusculo
FROM funcionarios;
```

## O que fazer

1. Consulte a tabela `funcionarios`.
2. Retorne `UPPER(nome)` como `nome_maiusculo` e `LOWER(cargo)` como `cargo_minusculo`.

## Dica

Aplique cada função diretamente sobre o nome da coluna e defina o alias com `AS`.

## Resultado esperado

6 linhas com nomes totalmente em MAIÚSCULAS (ex.: `LUCAS ALVES`) e cargos totalmente em minúsculas (ex.: `dev backend`).
