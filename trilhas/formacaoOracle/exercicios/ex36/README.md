# Exercício 36 — Identificando Clientes Sem Pedidos (Anti-Join)

> **Missão 5 — JOINs & Consultas Multi-Tabela**

## Objetivo

Encontrar exclusivamente os clientes que nunca compraram combinando `LEFT JOIN` com `WHERE p.id IS NULL`.

## Conceito (Aprenda antes de codar)

O padrão **`LEFT JOIN ... WHERE direita.id IS NULL`** é conhecido como *anti-join* e é uma das técnicas mais usadas em CRM e marketing para localizar clientes inativos ou produtos sem vendas.

## O que fazer

1. Faça `LEFT JOIN` entre `clientes c` e `pedidos p` em `c.id = p.cliente_id`.
2. Adicione `WHERE p.id IS NULL`.
3. Selecione `c.id`, `c.nome` e `c.cidade`.

## Dica

Se `p.id` for `NULL` após o `LEFT JOIN`, significa que o cliente não possui nenhum pedido associado.

## Resultado esperado

2 linhas: `Diego Rocha` (São Paulo) e `Felipe Lima` (Curitiba).
