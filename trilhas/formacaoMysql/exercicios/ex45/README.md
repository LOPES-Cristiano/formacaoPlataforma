# Exercício 45 — Evoluir schema com ALTER TABLE

## Objetivo
Adicionar uma nova coluna `telefone` do tipo `VARCHAR(20)` à tabela `clientes` usando `ALTER TABLE`.

## Conceito (Aprenda antes de codar)
`ALTER TABLE` permite modificar a estrutura de uma tabela já existente sem perder os dados armazenados — como adicionar colunas (`ADD COLUMN`), alterar tipos (`MODIFY COLUMN`) ou remover colunas (`DROP COLUMN`).

## O que fazer
1. Escreva `ALTER TABLE clientes`.
2. Use a cláusula `ADD COLUMN telefone VARCHAR(20)`.
3. Finalize com ponto e vírgula e execute para validar a alteração estrutural.

## Dica
No MySQL, você também pode posicionar a nova coluna usando `AFTER email` ao final do `ADD COLUMN`.

## Resultado esperado
```text
[MYSQL] Comando ALTER TABLE validado e executado com sucesso.
```
