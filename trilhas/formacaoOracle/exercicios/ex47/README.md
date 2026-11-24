# Exercício 47 — Otimizando Consultas com CREATE INDEX

> **Missão 7 — Views, Índices & Introdução ao PL/SQL**

## Objetivo

Criar um índice composto B-Tree na tabela `pedidos` para acelerar buscas frequentes por cliente e status.

## Conceito (Aprenda antes de codar)

**Índices** no Oracle (por padrão do tipo **B-Tree**) funcionam como o índice remissivo de um livro: evitam leituras completas de tabela (*Full Table Scan*) em tabelas com milhões de linhas.

Um **índice composto** como `(cliente_id, status)` acelera filtros que usam `cliente_id` isoladamente ou `cliente_id` + `status` juntos:

```sql
CREATE INDEX idx_pedidos_cliente_status ON pedidos (cliente_id, status);
```

## O que fazer

1. Crie o índice `idx_pedidos_cliente_status` na tabela `pedidos` sobre as colunas `(cliente_id, status)`.

## Dica

A sintaxe é `CREATE INDEX nome_indice ON nome_tabela (col1, col2);`.

## Resultado esperado

Mensagem de validação Oracle confirmando que o comando `CREATE INDEX` foi executado com sucesso.
