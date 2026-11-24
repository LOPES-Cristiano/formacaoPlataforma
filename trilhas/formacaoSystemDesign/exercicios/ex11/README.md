# Exercício 11 — Design de Encurtador de URL (Base62)

## Objetivo

Implementar o codificador **Base62** usado por encurtadores de URL em escala (como Bit.ly) para transformar IDs numéricos distribuídos em códigos curtos, únicos e sem colisões.

## Conceito

Um encurtador de URL tem proporção extrema de leitura para escrita (~100:1). Em vez de gerar strings aleatórias e verificar colisões no banco, alocamos **blocos de IDs inteiros** e convertemos cada ID para **Base62** (`0-9`, `a-z`, `A-Z`): com apenas 7 caracteres, cabem mais de **3,5 trilhões** de URLs únicas.

## O que fazer

1. Complete `encodeBase62(numero)` usando o alfabeto `0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ`.
2. Se `numero === 0`, retorne `'0'`.
3. Enquanto `n > 0`, pegue `resto = n % 62`, prefixe `ALFABETO[resto]` ao resultado e faça `n = Math.floor(n / 62)`.

## Dica

Construa a string fazendo `resultado = ALFABETO[n % 62] + resultado; n = Math.floor(n / 62);`.

## Resultado esperado

```text
ID 125 -> 21
ID 1000000 -> 4c92
ID 3521614606207 -> ZZZZZZZ
```
