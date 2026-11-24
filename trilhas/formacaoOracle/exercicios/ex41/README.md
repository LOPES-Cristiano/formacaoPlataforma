# Exercício 41 — Criando Tabelas no Padrão Oracle (VARCHAR2, NUMBER, DATE)

> **Missão 6 — DDL Oracle, VARCHAR2/NUMBER & Sequences**

## Objetivo

Criar uma tabela de auditoria utilizando os tipos de dados nativos e recomendados do Oracle Database.

## Conceito (Aprenda antes de codar)

O Oracle Database possui tipos de dados próprios amplamente exigidos em projetos corporativos:

- **`NUMBER(p, s)`**: armazena inteiros ou decimais com precisão exata (ex.: `NUMBER(10)` para IDs, `NUMBER(10, 2)` para valores monetários).
- **`VARCHAR2(n)`**: tipo padrão oficial do Oracle para strings de tamanho variável (preferido em vez de `VARCHAR`).
- **`DATE`**: armazena data e hora até segundos.

```sql
CREATE TABLE auditoria_acesso (
  id NUMBER(10) PRIMARY KEY,
  usuario VARCHAR2(100) NOT NULL,
  acao VARCHAR2(50),
  criado_em DATE
);
```

## O que fazer

1. Crie a tabela `auditoria_acesso` com as colunas `id` (`NUMBER(10) PRIMARY KEY`), `usuario` (`VARCHAR2(100) NOT NULL`), `acao` (`VARCHAR2(50)`) e `criado_em` (`DATE`).

## Dica

Não coloque vírgula após a última coluna antes de fechar os parênteses `);`.

## Resultado esperado

Mensagem de confirmação indicando que a tabela `auditoria_acesso` foi criada com sucesso (4 colunas).
