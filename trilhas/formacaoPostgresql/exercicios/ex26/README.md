# Exercício 26 — Contagem de Cardinalidade com COUNT(DISTINCT)

## Objetivo
Medir quantos estados e cidades distintos existem na base de clientes.

## Conceito (Aprenda antes de codar)
`COUNT(DISTINCT coluna)` conta apenas valores únicos não nulos. É amplamente utilizado em métricas de produto e analytics (ex.: usuários ativos únicos, cidades atendidas, categorias vendidas).

## O que fazer
1. Abra o arquivo `exercicio26.sql`.
2. Consulte `COUNT(DISTINCT estado)` como `total_estados` e `COUNT(DISTINCT cidade)` como `total_cidades` na tabela `clientes`.
3. Execute e confira o resultado.

## Dica
Escreva `COUNT(DISTINCT estado) AS total_estados, COUNT(DISTINCT cidade) AS total_cidades`.

## Resultado esperado
```text
total_estados | total_cidades
--------------+--------------
4             | 4
(1 linha)
```
