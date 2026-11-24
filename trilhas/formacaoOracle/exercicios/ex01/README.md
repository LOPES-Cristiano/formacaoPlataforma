# Exercício 01 — Primeiro SELECT na Tabela DUAL

> **Missão 1 — Fundamentos Oracle SQL & DUAL**

## Objetivo

Executar sua primeira consulta no Oracle Database utilizando a tabela especial `DUAL` para retornar uma mensagem de texto com alias.

## Conceito (Aprenda antes de codar)

Diferente de outros bancos como MySQL ou PostgreSQL, no **Oracle Database** toda instrução `SELECT` exige obrigatoriamente uma cláusula `FROM`.

Quando você quer avaliar uma expressão, testar uma função ou exibir um texto fixo sem consultar uma tabela real de negócios, o Oracle fornece a tabela interna **`DUAL`** — uma tabela especial de sistema que possui exatamente **uma coluna (`DUMMY`) e uma única linha (`'X'`)**.

```sql
SELECT 'Bem-vindo ao Oracle' AS saudacao FROM dual;
```

## O que fazer

1. Escreva uma consulta `SELECT` que retorne o texto `'Olá, Oracle Database!'` com o apelido (`AS`) `mensagem`.
2. Utilize `FROM dual` no final da instrução.
3. Finalize o comando com ponto e vírgula (`;`).

## Dica

No Oracle, strings literais usam sempre **aspas simples** (`'...'`), enquanto aspas duplas são reservadas para identificadores.

## Resultado esperado

Uma tabela com 1 coluna (`mensagem`) e 1 linha contendo:

```text
mensagem
---------------------
Olá, Oracle Database!
(1 linha)
```
