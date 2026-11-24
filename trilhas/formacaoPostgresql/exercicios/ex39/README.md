# Exercício 39 — Multi-JOIN: Pedidos, Itens e Produtos

## Objetivo
Encadear dois `INNER JOIN`s para detalhar quais produtos compõem cada pedido.

## Conceito (Aprenda antes de codar)
Em relacionamentos muitos-para-muitos (N:N), como pedidos e produtos, existe uma tabela associativa (`itens_pedido`). Para ler o nome do produto junto com o pedido, encadeamos múltiplos `JOIN`s na mesma consulta.

## O que fazer
1. Abra o arquivo `exercicio39.sql`.
2. Una `pedidos p` com `itens_pedido ip` em `p.id = ip.pedido_id` e depois com `produtos pr` em `ip.produto_id = pr.id`.
3. Retorne `p.id AS pedido_id`, `pr.nome AS produto`, `ip.quantidade` e `ip.preco_unitario`.

## Dica
Escreva dois blocos `INNER JOIN ... ON ...` sequenciais na cláusula `FROM`.

## Resultado esperado
```text
pedido_id | produto            | quantidade | preco_unitario
----------+--------------------+------------+---------------
101       | Notebook Pro       | 1          | 4500
101       | Mouse Gamer        | 1          | 180
102       | Teclado Mecânico   | 1          | 390
103       | Monitor 27 4K      | 1          | 1850
104       | Cadeira Ergonômica | 1          | 1290
106       | Mouse Gamer        | 1          | 180
(6 linhas)
```
