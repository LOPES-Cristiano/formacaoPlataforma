# Exercício 10 — Combinando Condições com AND e OR

## Objetivo
Aplicar múltiplos critérios simultâneos no filtro `WHERE` com operadores lógicos.

## Conceito (Aprenda antes de codar)
Operadores lógicos como `AND` (todas as condições verdadeiras) e `OR` (pelo menos uma verdadeira) permitem consultas precisas. Lembre-se que `AND` tem precedência sobre `OR`; use parênteses sempre que misturá-los.

## O que fazer
1. Abra o arquivo `exercicio10.sql`.
2. Consulte `nome`, `categoria` e `preco` da tabela `produtos` onde `categoria = 'Informática'` E `preco > 2000`.
3. Execute e confirme que apenas o `Notebook Pro` atende aos dois critérios.

## Dica
Use `WHERE categoria = 'Informática' AND preco > 2000;`.

## Resultado esperado
```text
nome         | categoria   | preco
-------------+-------------+------
Notebook Pro | Informática | 4500
(1 linha)
```
