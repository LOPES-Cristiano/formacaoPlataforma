# Exercício 43 — Atualizando Dados com Segurança (UPDATE + WHERE)

## Objetivo
Alterar o preço de um único produto usando `UPDATE ... SET ... WHERE` e conferir o novo valor.

## Conceito (Aprenda antes de codar)
Um `UPDATE` sem `WHERE` sobrescreve **todas** as linhas da tabela — um dos incidentes mais perigosos em banco de dados. Sempre valide o filtro `WHERE` pela chave primária ou condição específica.

## O que fazer
1. Abra o arquivo `exercicio43.sql`.
2. Atualize o `preco` do produto de `id = 2` (`Mouse Gamer`) para `199.90`.
3. Execute `SELECT id, nome, preco FROM produtos WHERE id = 2;` para confirmar a alteração.

## Dica
Use `UPDATE produtos SET preco = 199.90 WHERE id = 2;` seguido do `SELECT`.

## Resultado esperado
```text
1 linha atualizada em 'produtos'.

id | nome        | preco
---+-------------+------
2  | Mouse Gamer | 199.9
(1 linha)
```
