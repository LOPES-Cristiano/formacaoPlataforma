# Exercício 43 — Atualizar registros com segurança usando UPDATE e WHERE

## Objetivo
Reajustar em 10% o preço apenas dos produtos da categoria `'Periféricos'` e confirmar os novos valores.

## Conceito (Aprenda antes de codar)
O comando `UPDATE tabela SET coluna = expressao WHERE condicao` altera dados existentes. A cláusula `WHERE` é fundamental: sem ela, todos os registros da tabela seriam modificados.

## O que fazer
1. Escreva `UPDATE produtos SET preco = preco * 1.1 WHERE categoria = 'Periféricos';`.
2. Adicione em seguida `SELECT nome, categoria, preco FROM produtos WHERE categoria = 'Periféricos';`.
3. Execute e verifique que 2 linhas foram atualizadas com os novos preços.

## Dica
Em produção, sempre teste a condição do `WHERE` primeiro com um `SELECT` antes de rodar o `UPDATE`.

## Resultado esperado
```text
2 linhas atualizadas em 'produtos'.

nome             | categoria   | preco
-----------------+-------------+------
Mouse Gamer      | Periféricos | 198  
Teclado Mecânico | Periféricos | 429  
(2 linhas)
```
