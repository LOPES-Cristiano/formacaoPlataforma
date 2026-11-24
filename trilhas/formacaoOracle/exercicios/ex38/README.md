# Exercício 38 — JOIN Triplo: Clientes, Pedidos e Itens

> **Missão 5 — JOINs & Consultas Multi-Tabela**

## Objetivo

Encadear dois `INNER JOIN` na mesma consulta para relacionar `clientes`, `pedidos` e `itens_pedido`.

## Conceito (Aprenda antes de codar)

No Oracle SQL, você pode encadear quantos `JOIN` forem necessários em sequência. Cada `JOIN` se conecta a qualquer tabela já presente anteriormente na cláusula `FROM`:

```sql
SELECT c.nome AS cliente, p.id AS pedido_id, i.produto_id, i.preco_unitario
FROM clientes c
INNER JOIN pedidos p ON c.id = p.cliente_id
INNER JOIN itens_pedido i ON p.id = i.pedido_id;
```

## O que fazer

1. Una `clientes c` com `pedidos p` (`ON c.id = p.cliente_id`).
2. Encadeie `INNER JOIN itens_pedido i ON p.id = i.pedido_id`.
3. Selecione `c.nome AS cliente`, `p.id AS pedido_id`, `i.produto_id` e `i.preco_unitario`.

## Dica

Verifique se o segundo `JOIN` liga `p.id` com `i.pedido_id`.

## Resultado esperado

6 linhas mostrando o nome do cliente, o número do pedido, o id do produto e o preço unitário de cada item.
