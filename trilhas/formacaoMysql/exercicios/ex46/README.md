# Exercício 46 — Otimizar consultas com CREATE INDEX

## Objetivo
Criar um índice composto nas colunas `cliente_id` e `status` da tabela `pedidos` para acelerar filtros e junções.

## Conceito (Aprenda antes de codar)
Índices (B-Tree no MySQL/InnoDB) funcionam como o índice remissivo de um livro: permitem ao banco localizar linhas rapidamente sem varrer a tabela inteira (full table scan).

## O que fazer
1. Escreva `CREATE INDEX idx_pedidos_cliente_status`.
2. Aponte para a tabela `pedidos` com as colunas `(cliente_id, status)`.
3. Execute e confirme a validação do comando no MySQL.

## Dica
Em índices compostos, a ordem das colunas importa: coloque primeiro a coluna mais usada em filtros de igualdade ou junções.

## Resultado esperado
```text
[MYSQL] Comando CREATE INDEX validado e executado com sucesso.
```
