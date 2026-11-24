# Exercício 09 — Filtrar registros por igualdade com WHERE

## Objetivo
Buscar apenas os clientes que residem no estado de São Paulo (`SP`).

## Conceito (Aprenda antes de codar)
A cláusula `WHERE` filtra as linhas retornadas por uma consulta com base em uma condição booleana. Strings em SQL devem ser delimitadas por aspas simples (`'SP'`).

## O que fazer
1. Selecione `nome`, `email` e `cidade` da tabela `clientes`.
2. Adicione a cláusula `WHERE estado = 'SP'`.
3. Execute a consulta e confirme que apenas os clientes paulistas são exibidos.

## Dica
No MySQL padrão, prefira sempre aspas simples (`'SP'`) para literais de texto.

## Resultado esperado
```text
nome        | email         | cidade   
------------+---------------+----------
Ana Silva   | ana@email.com | São Paulo
Diego Rocha | NULL          | São Paulo
(2 linhas)
```
