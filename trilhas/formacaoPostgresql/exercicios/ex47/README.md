# Exercício 47 — Índices B-Tree e GIN no PostgreSQL

## Objetivo
Criar um índice B-Tree para filtros relacionais e um índice GIN para buscas em colunas `JSONB`.

## Conceito (Aprenda antes de codar)
O **PostgreSQL** oferece diversos tipos de índices especializados:
- **B-Tree** (padrão): ideal para `=`, `<`, `>`, `BETWEEN` e `ORDER BY`;
- **GIN (Generalized Inverted Index)**: ideal para colunas `JSONB`, arrays e busca *Full-Text Search*.

## O que fazer
1. Abra o arquivo `exercicio47.sql`.
2. Crie o índice B-Tree `idx_clientes_estado` na tabela `clientes` sobre a coluna `(estado)`.
3. Crie o índice GIN `idx_eventos_payload_gin` na tabela `eventos_sistema` usando `USING GIN (payload)`.

## Dica
Use `CREATE INDEX idx_clientes_estado ON clientes (estado);` e `CREATE INDEX idx_eventos_payload_gin ON eventos_sistema USING GIN (payload);`.

## Resultado esperado
```text
[POSTGRESQL] Comando CREATE INDEX validado e executado com sucesso.

[POSTGRESQL] Comando CREATE INDEX validado e executado com sucesso.
```
