# Exercício 12 — Filtrando Listas de Valores com IN

## Objetivo
Simplificar múltiplos filtros `OR` sobre a mesma coluna usando o operador `IN`.

## Conceito (Aprenda antes de codar)
Em vez de escrever `estado = 'SP' OR estado = 'PR' OR estado = 'MG'`, o operador `IN ('SP', 'PR', 'MG')` deixa a query mais legível e facilita otimizações do planejador do PostgreSQL.

## O que fazer
1. Abra o arquivo `exercicio12.sql`.
2. Liste `nome`, `cidade` e `estado` da tabela `clientes` cujo `estado` esteja na lista `('PR', 'MG')`.
3. Execute e confira os 3 clientes retornados.

## Dica
Use `WHERE estado IN ('PR', 'MG')`.

## Resultado esperado
```text
nome         | cidade         | estado
-------------+----------------+-------
Bruno Costa  | Curitiba       | PR
Carla Mendes | Belo Horizonte | MG
Felipe Lima  | Curitiba       | PR
(3 linhas)
```
