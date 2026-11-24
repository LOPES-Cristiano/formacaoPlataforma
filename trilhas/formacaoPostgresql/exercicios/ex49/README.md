# Exercício 49 — Transações ACID com BEGIN e COMMIT

## Objetivo
Executar uma baixa de estoque dentro de um bloco transacional atômico no PostgreSQL.

## Conceito (Aprenda antes de codar)
O **PostgreSQL** implementa transações **ACID** completas com **MVCC** (*Multi-Version Concurrency Control*). Tudo entre `BEGIN;` e `COMMIT;` é confirmado em conjunto; se algo falhar no meio, `ROLLBACK;` desfaz todas as alterações mantendo a consistência do banco.

## O que fazer
1. Abra o arquivo `exercicio49.sql`.
2. Inicie uma transação com `BEGIN;`.
3. Atualize o estoque do produto `id = 1` diminuindo em 1 unidade (`estoque = estoque - 1`) e finalize com `COMMIT;`.

## Dica
Escreva `BEGIN;`, depois `UPDATE produtos SET estoque = estoque - 1 WHERE id = 1;`, e encerre com `COMMIT;`.

## Resultado esperado
```text
[POSTGRESQL] Comando BEGIN validado e executado com sucesso.

1 linha atualizada em 'produtos'.

[POSTGRESQL] Comando COMMIT validado e executado com sucesso.
```
