# Exercício 42 — Criando Sequences no Oracle com CREATE SEQUENCE

> **Missão 6 — DDL Oracle, VARCHAR2/NUMBER & Sequences**

## Objetivo

Criar um objeto `SEQUENCE` no Oracle para geração automática de chaves primárias numéricas.

## Conceito (Aprenda antes de codar)

Tradicionalmente no Oracle, chaves primárias autoincrementais são geradas por objetos independentes chamados **`SEQUENCE`** (usados depois com `seq_nome.NEXTVAL` e `seq_nome.CURRVAL`):

```sql
CREATE SEQUENCE seq_auditoria_id
  START WITH 1
  INCREMENT BY 1
  NOCACHE;
```

*(A partir do Oracle 12c também existem colunas `GENERATED AS IDENTITY`, que usam sequences internamente.)*

## O que fazer

1. Crie uma sequence chamada `seq_auditoria_id` iniciando em `1` (`START WITH 1`), incrementando de `1` em `1` (`INCREMENT BY 1`) e com `NOCACHE`.

## Dica

Use `CREATE SEQUENCE seq_auditoria_id START WITH 1 INCREMENT BY 1 NOCACHE;`.

## Resultado esperado

Mensagem de validação Oracle confirmando que o comando `CREATE SEQUENCE` foi executado com sucesso.
