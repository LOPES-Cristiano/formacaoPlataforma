# Exercício 35 — LEFT JOIN — todos os clientes com ou sem pedidos

## Objetivo
Exibir todos os clientes cadastrados e os respectivos pedidos, mantendo na listagem até quem nunca comprou.

## Conceito (Aprenda antes de codar)
O `LEFT JOIN` preserva todas as linhas da tabela à esquerda (`clientes`). Quando não há correspondência na tabela à direita (`pedidos`), o MySQL preenche as colunas da direita com `NULL`.

## O que fazer
1. Escreva `FROM clientes c LEFT JOIN pedidos p ON c.id = p.cliente_id`.
2. Selecione `c.nome`, `p.id AS pedido_id` e `p.total`.
3. Ordene por `c.id ASC` e observe os valores `NULL` para clientes sem pedido.

## Dica
Compare o número de linhas deste exercício com o Exercício 33: aqui `Diego Rocha` e `Felipe Lima` aparecem mesmo sem compras.

## Resultado esperado
```text
nome         | pedido_id | total
-------------+-----------+------
Ana Silva    | 101       | 4680 
Ana Silva    | 103       | 1850 
Bruno Costa  | 102       | 390  
Bruno Costa  | 106       | 180  
Carla Mendes | 104       | 1290 
Diego Rocha  | NULL      | NULL 
Elena Souza  | 105       | 260  
Felipe Lima  | NULL      | NULL 
(8 linhas)
```
