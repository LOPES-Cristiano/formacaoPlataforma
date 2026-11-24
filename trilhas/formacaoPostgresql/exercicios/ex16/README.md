# Exercício 16 — Paginação e Top-N com LIMIT e OFFSET

## Objetivo
Retornar apenas os 3 produtos mais caros do catálogo usando `ORDER BY` combinado com `LIMIT` e `OFFSET`.

## Conceito (Aprenda antes de codar)
No PostgreSQL, `LIMIT n` restringe a quantidade de linhas retornadas e `OFFSET m` pula os primeiros `m` registros — padrão clássico para rankings (Top-N) e paginação em APIs REST.

## O que fazer
1. Abra o arquivo `exercicio16.sql`.
2. Consulte `nome`, `categoria` e `preco` da tabela `produtos`, ordenados por `preco DESC`, retornando apenas os 3 primeiros (`LIMIT 3 OFFSET 0`).
3. Execute e verifique o Top 3 do catálogo.

## Dica
Combine `ORDER BY preco DESC LIMIT 3 OFFSET 0;`.

## Resultado esperado
```text
nome               | categoria   | preco
-------------------+-------------+------
Notebook Pro       | Informática | 4500
Monitor 27 4K      | Informática | 1850
Cadeira Ergonômica | Móveis      | 1290
(3 linhas)
```
