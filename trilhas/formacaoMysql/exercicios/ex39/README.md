# Exercício 39 — JOIN múltiplo: pedidos, itens e produtos

## Objetivo
Detalhar quais produtos compõem cada pedido, unindo três tabelas (`pedidos`, `itens_pedido` e `produtos`).

## Conceito (Aprenda antes de codar)
Em relacionamentos muitos-para-muitos (N:N), uma tabela associativa (`itens_pedido`) conecta `pedidos` e `produtos`. Podemos encadear dois `INNER JOIN` seguidos para navegar pelas três tabelas.

## O que fazer
1. Comece por `FROM pedidos p INNER JOIN itens_pedido i ON p.id = i.pedido_id`.
2. Encadeie `INNER JOIN produtos pr ON i.produto_id = pr.id`.
3. Selecione `p.id AS pedido_id`, `pr.nome AS produto`, `i.quantidade` e `i.preco_unitario`, ordenando por `p.id ASC`.

## Dica
Você pode encadear quantos `JOIN` forem necessários; cada novo `JOIN` pode referenciar qualquer tabela já declarada anteriormente.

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
