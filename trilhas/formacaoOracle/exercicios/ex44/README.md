# Exercício 44 — Atualizando Dados com Segurança usando UPDATE e WHERE

> **Missão 6 — DDL Oracle, VARCHAR2/NUMBER & Sequences**

## Objetivo

Aplicar um reajuste de 10% no preço apenas dos produtos da categoria `'Periféricos'` usando `UPDATE ... WHERE`.

## Conceito (Aprenda antes de codar)

O comando **`UPDATE`** modifica valores existentes em uma tabela.

> **Regra de sobrevivência de todo DBA Oracle:** nunca execute um `UPDATE` sem cláusula `WHERE`, a menos que queira sobrescrever a tabela inteira!

```sql
UPDATE produtos
SET preco = preco * 1.10
WHERE categoria = 'Periféricos';
```

## O que fazer

1. Atualize a tabela `produtos` definindo `preco = preco * 1.10` apenas onde `categoria = 'Periféricos'`.
2. Logo depois, faça um `SELECT nome, categoria, preco FROM produtos WHERE categoria = 'Periféricos';` para validar o reajuste.

## Dica

Os 2 periféricos (`Mouse Gamer` e `Teclado Mecânico`) passarão de 180 e 390 para 198 e 429.

## Resultado esperado

Confirmação de `2 linhas atualizadas em 'produtos'` e exibição dos novos preços (`198` e `429`).
