# Exercício 48 — Criando Views para Relatórios Reutilizáveis

## Objetivo
Encapsular uma consulta de pedidos pagos em uma `VIEW` para padronizar o acesso de times de analytics e aplicações.

## Conceito (Aprenda antes de codar)
Uma **View** (`CREATE OR REPLACE VIEW`) é uma consulta salva no catálogo do PostgreSQL que se comporta como uma tabela virtual. Ela simplifica relatórios recorrentes e ajuda a restringir quais colunas cada perfil de usuário pode visualizar.

## O que fazer
1. Abra o arquivo `exercicio48.sql`.
2. Crie a view `vw_pedidos_pagos` usando `CREATE OR REPLACE VIEW vw_pedidos_pagos AS`.
3. Defina a consulta da view retornando `id`, `cliente_id`, `data_pedido` e `total` de `pedidos` onde `status = 'PAGO'`.

## Dica
Use `CREATE OR REPLACE VIEW vw_pedidos_pagos AS SELECT id, cliente_id, data_pedido, total FROM pedidos WHERE status = 'PAGO';`.

## Resultado esperado
```text
[POSTGRESQL] Comando CREATE OR validado e executado com sucesso.
```
