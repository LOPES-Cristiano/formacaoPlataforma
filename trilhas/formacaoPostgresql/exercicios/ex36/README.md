# Exercício 36 — Encontrando Clientes Sem Compras (Anti-Join)

## Objetivo
Descobrir quais clientes cadastrados nunca fizeram um pedido usando o padrão `LEFT JOIN ... WHERE ... IS NULL`.

## Conceito (Aprenda antes de codar)
O **Anti-Join** (`LEFT JOIN` filtrado por chave nula à direita) é uma técnica clássica em PostgreSQL para campanhas de reativação, detecção de registros órfãos e auditoria de integridade.

## O que fazer
1. Abra o arquivo `exercicio36.sql`.
2. Faça um `LEFT JOIN` de `clientes c` com `pedidos p` em `c.id = p.cliente_id`.
3. Filtre `WHERE p.id IS NULL` e retorne `c.nome`, `c.cidade` e `c.estado`.

## Dica
Use `WHERE p.id IS NULL;` após o `LEFT JOIN`.

## Resultado esperado
```text
nome        | cidade    | estado
------------+-----------+-------
Diego Rocha | São Paulo | SP
Felipe Lima | Curitiba  | PR
(2 linhas)
```
