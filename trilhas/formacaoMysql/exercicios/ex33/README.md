# Exercício 33 — INNER JOIN entre clientes e pedidos

## Objetivo
Relacionar as tabelas `clientes` e `pedidos` para exibir o nome do cliente ao lado dos dados de cada pedido.

## Conceito (Aprenda antes de codar)
O `INNER JOIN` combina linhas de duas tabelas sempre que a condição de junção (`ON`) for satisfeita — normalmente ligando uma chave primária (`clientes.id`) a uma chave estrangeira (`pedidos.cliente_id`).

## O que fazer
1. Use `FROM clientes c INNER JOIN pedidos p ON c.id = p.cliente_id`.
2. Selecione `c.nome`, `p.id AS pedido_id`, `p.status` e `p.total`.
3. Ordene por `p.id ASC` e execute.

## Dica
Dar aliases curtos às tabelas (`c` para `clientes`, `p` para `pedidos`) evita ambiguidade quando ambas possuem colunas com o mesmo nome, como `id`.

## Resultado esperado
```text
nome         | pedido_id | status    | total
-------------+-----------+-----------+------
Ana Silva    | 101       | PAGO      | 4680 
Ana Silva    | 103       | PENDENTE  | 1850 
Bruno Costa  | 102       | PAGO      | 390  
Bruno Costa  | 106       | PAGO      | 180  
Carla Mendes | 104       | PAGO      | 1290 
Elena Souza  | 105       | CANCELADO | 260  
(6 linhas)
```
