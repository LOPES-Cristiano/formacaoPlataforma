# Exercício 12 — Filtrar conjuntos de valores com IN

## Objetivo
Listar os clientes que moram nos estados de São Paulo (`SP`) ou Rio de Janeiro (`RJ`).

## Conceito (Aprenda antes de codar)
O operador `IN (valor1, valor2, ...)` é uma forma mais enxuta e legível de escrever várias condições `OR` sobre a mesma coluna.

## O que fazer
1. Selecione `nome`, `cidade` e `estado` da tabela `clientes`.
2. Adicione o filtro `WHERE estado IN ('SP', 'RJ')`.
3. Execute a consulta e verifique os clientes retornados.

## Dica
Você também pode negar a lista usando `NOT IN ('SP', 'RJ')` quando quiser excluir determinados valores.

## Resultado esperado
```text
nome        | cidade         | estado
------------+----------------+-------
Ana Silva   | São Paulo      | SP    
Diego Rocha | São Paulo      | SP    
Elena Souza | Rio de Janeiro | RJ    
(3 linhas)
```
