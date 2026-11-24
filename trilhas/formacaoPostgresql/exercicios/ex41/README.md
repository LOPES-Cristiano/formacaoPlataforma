# Exercício 41 — Criando Tabelas com SERIAL, TEXT e JSONB

## Objetivo
Definir uma nova tabela usando tipos idiomáticos do PostgreSQL: `SERIAL`, `TEXT`, `JSONB` e `TIMESTAMP`.

## Conceito (Aprenda antes de codar)
O **PostgreSQL** se destaca por tipos ricos nativos:
- `SERIAL` (ou `GENERATED ALWAYS AS IDENTITY`) cria chaves primárias autoincrementais;
- `TEXT` armazena strings de tamanho arbitrário sem penalidade de performance em relação a `VARCHAR`;
- `JSONB` armazena JSON em formato binário indexável, combinando o melhor do mundo relacional e NoSQL.

## O que fazer
1. Abra o arquivo `exercicio41.sql`.
2. Crie a tabela `eventos_sistema` com as colunas: `id SERIAL PRIMARY KEY`, `tipo TEXT NOT NULL`, `payload JSONB` e `criado_em TIMESTAMP`.
3. Execute e verifique a confirmação de criação da tabela com 4 colunas.

## Dica
Use `CREATE TABLE eventos_sistema (id SERIAL PRIMARY KEY, tipo TEXT NOT NULL, payload JSONB, criado_em TIMESTAMP);`.

## Resultado esperado
```text
Tabela 'eventos_sistema' criada com sucesso (4 colunas).
```
