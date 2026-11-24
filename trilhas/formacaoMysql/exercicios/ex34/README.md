# Exercício 34 — INNER JOIN filtrado por status de pedido

## Objetivo
Listar nome, cidade, data e valor apenas dos pedidos que já foram pagos, do maior valor para o menor.

## Conceito (Aprenda antes de codar)
Após unir tabelas com `INNER JOIN`, você pode aplicar normalmente `WHERE` e `ORDER BY` referenciando colunas de qualquer uma das tabelas envolvidas.

## O que fazer
1. Faça `INNER JOIN` entre `clientes c` e `pedidos p` por `c.id = p.cliente_id`.
2. Selecione `c.nome`, `c.cidade`, `p.data_pedido` e `p.total`.
3. Filtre com `WHERE p.status = 'PAGO'` e ordene por `p.total DESC`.

## Dica
Qualificar as colunas com o alias da tabela (`p.status`, `p.total`) torna a consulta mais clara e segura contra conflitos de nome.

## Resultado esperado
```text
nome         | cidade         | data_pedido | total
-------------+----------------+-------------+------
Ana Silva    | São Paulo      | 2025-05-01  | 4680 
Carla Mendes | Belo Horizonte | 2025-05-12  | 1290 
Bruno Costa  | Curitiba       | 2025-05-03  | 390  
Bruno Costa  | Curitiba       | 2025-05-20  | 180  
(4 linhas)
```
