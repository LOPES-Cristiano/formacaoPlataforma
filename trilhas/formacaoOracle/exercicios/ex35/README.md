# Exercício 35 — LEFT JOIN: Todos os Clientes e Seus Pedidos

> **Missão 5 — JOINs & Consultas Multi-Tabela**

## Objetivo

Listar **todos** os clientes da base, incluindo aqueles que ainda não realizaram nenhum pedido, usando `LEFT JOIN`.

## Conceito (Aprenda antes de codar)

Enquanto o `INNER JOIN` descarta registros sem correspondência, o **`LEFT JOIN`** (ou `LEFT OUTER JOIN`) preserva **todas as linhas da tabela à esquerda** (`clientes`), preenchendo com `NULL` as colunas da tabela à direita (`pedidos`) quando não houver pedido correspondente.

## O que fazer

1. Parta de `clientes c` e faça `LEFT JOIN pedidos p ON c.id = p.cliente_id`.
2. Selecione `c.nome AS cliente`, `p.id AS pedido_id` e `p.total`.

## Dica

A tabela que você quer preservar por completo (`clientes`) deve vir antes do `LEFT JOIN`.

## Resultado esperado

8 linhas, incluindo `Diego Rocha` e `Felipe Lima` com `pedido_id` e `total` iguais a `NULL`.
