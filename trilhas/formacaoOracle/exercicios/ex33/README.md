# Exercício 33 — Primeiro INNER JOIN: Pedidos e Clientes

> **Missão 5 — JOINs & Consultas Multi-Tabela**

## Objetivo

Cruzar as tabelas `pedidos` e `clientes` com `INNER JOIN` para exibir o nome do cliente em cada pedido.

## Conceito (Aprenda antes de codar)

Em bancos relacionais normalizados, a tabela `pedidos` guarda apenas o `cliente_id` (chave estrangeira). Para trazer o nome do cliente, unimos as duas tabelas com **`INNER JOIN ... ON`**:

```sql
SELECT p.id AS pedido_id, c.nome AS cliente, p.status, p.total
FROM pedidos p
INNER JOIN clientes c ON p.cliente_id = c.id;
```

*(Nota Oracle: use aliases curtos de tabela como `p` e `c` sem a palavra `AS`, pois o Oracle não permite `AS` em aliases de tabelas!)*

## O que fazer

1. Faça um `INNER JOIN` entre `pedidos p` e `clientes c` usando `ON p.cliente_id = c.id`.
2. Exiba `p.id AS pedido_id`, `c.nome AS cliente`, `p.status` e `p.total`.

## Dica

No Oracle SQL, escreva `FROM pedidos p INNER JOIN clientes c` (sem `AS` antes de `p` e `c`).

## Resultado esperado

6 linhas relacionando os pedidos 101 a 106 aos nomes de seus respectivos clientes.
