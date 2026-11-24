# Exercício 17 — Tratando Nulos no Oracle com NVL

> **Missão 3 — Funções Oracle**

## Objetivo

Substituir e-mails nulos por um texto padrão utilizando a função clássica do Oracle `NVL`.

## Conceito (Aprenda antes de codar)

A função **`NVL(expressao, valor_padrao)`** é uma das marcas registradas do Oracle SQL. Se o primeiro argumento for `NULL`, ela retorna o segundo argumento; caso contrário, retorna o valor original.

```sql
SELECT nome, NVL(email, 'sem-email@empresa.com') AS email_contato
FROM clientes;
```

## O que fazer

1. Consulte `nome` e `NVL(email, 'sem-email@empresa.com')` com alias `email_contato` na tabela `clientes`.

## Dica

Verifique se o cliente `Diego Rocha` passa a exibir `'sem-email@empresa.com'` em vez de `NULL`.

## Resultado esperado

6 linhas, onde todos os clientes têm e-mail exibido e `Diego Rocha` aparece com `sem-email@empresa.com`.
