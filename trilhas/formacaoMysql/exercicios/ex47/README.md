# Exercício 47 — Encapsular consultas recorrentes com CREATE VIEW

## Objetivo
Criar uma visão (`VIEW`) chamada `vw_pedidos_pagos` que consolida o nome do cliente, o número do pedido e o valor total dos pedidos pagos.

## Conceito (Aprenda antes de codar)
Uma `VIEW` é uma consulta SQL nomeada e salva no banco de dados que se comporta como uma tabela virtual. Ela simplifica relatórios complexos e ajuda a padronizar regras de negócio.

## O que fazer
1. Inicie com `CREATE VIEW vw_pedidos_pagos AS`.
2. Escreva o `SELECT` unindo `clientes c` e `pedidos p` onde `p.status = 'PAGO'`.
3. Execute e valide a criação da view.

## Dica
Use `CREATE OR REPLACE VIEW` quando precisar atualizar a definição de uma view já existente sem apagá-la antes.

## Resultado esperado
```text
[MYSQL] Comando CREATE VIEW validado e executado com sucesso.
```
