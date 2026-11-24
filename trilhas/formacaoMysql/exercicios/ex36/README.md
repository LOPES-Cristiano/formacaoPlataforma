# Exercício 36 — Encontrar clientes sem nenhum pedido (Anti-Join)

## Objetivo
Identificar clientes cadastrados que ainda não realizaram nenhuma compra na plataforma.

## Conceito (Aprenda antes de codar)
O padrão `LEFT JOIN ... WHERE tabela_direita.id IS NULL` (conhecido como anti-join) é uma das técnicas mais usadas em SQL para encontrar registros órfãos ou clientes inativos.

## O que fazer
1. Faça `LEFT JOIN` de `clientes c` com `pedidos p` usando `c.id = p.cliente_id`.
2. Selecione `c.id`, `c.nome` e `c.cidade`.
3. Adicione `WHERE p.id IS NULL` para manter apenas quem não tem pedido.

## Dica
Essa consulta é muito usada por times de marketing para campanhas de reativação de clientes.

## Resultado esperado
```text
id | nome        | cidade   
---+-------------+----------
4  | Diego Rocha | São Paulo
6  | Felipe Lima | Curitiba 
(2 linhas)
```
