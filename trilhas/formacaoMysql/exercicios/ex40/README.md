# Exercício 40 — Ranking de clientes por valor gasto em pedidos pagos

## Objetivo
Construir um ranking com o total de pedidos pagos e o valor acumulado gasto por cada cliente.

## Conceito (Aprenda antes de codar)
Unindo `INNER JOIN`, `WHERE`, `GROUP BY`, `COUNT`, `SUM` e `ORDER BY`, conseguimos responder perguntas estratégicas de negócio como 'quem são os nossos melhores clientes?'.

## O que fazer
1. Junte `clientes c` e `pedidos p` por `c.id = p.cliente_id`.
2. Filtre apenas `WHERE p.status = 'PAGO'`.
3. Selecione `c.nome`, `COUNT(*) AS total_pedidos` e `SUM(p.total) AS valor_gasto`, agrupe por `c.nome` e ordene por `valor_gasto DESC`.

## Dica
Verifique a ordem das cláusulas: `FROM` → `JOIN` → `WHERE` → `GROUP BY` → `ORDER BY`.

## Resultado esperado
```text
c.nome       | total_pedidos | valor_gasto
-------------+---------------+------------
Ana Silva    | 1             | 4680       
Carla Mendes | 1             | 1290       
Bruno Costa  | 2             | 570        
(3 linhas)
```
