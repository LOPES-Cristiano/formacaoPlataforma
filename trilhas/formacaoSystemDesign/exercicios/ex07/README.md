# Exercício 07 — Sharding & Consistent Hashing

## Objetivo

Comparar quantas chaves precisam ser movidas ao adicionar um novo servidor usando **Hash Modular (`hash % N`)** versus **Consistent Hashing** em um anel de `0..359` graus.

## Conceito

Com `hash(chave) % N`, adicionar 1 servidor (de 3 para 4) invalida quase **75% das chaves** de uma vez — uma tempestade de cache misses! Com **Consistent Hashing**, servidores e chaves vivem no mesmo anel circular: ao adicionar um novo nó, apenas as chaves entre ele e o nó anterior (~`1/N`) se movem.

## O que fazer

1. Complete `escolherNoNoAnel(posicaoChave, nosOrdenados)` onde cada nó tem `{ id, pos }` ordenados por `pos` crescente.
2. Encontre o primeiro nó cujo `no.pos >= posicaoChave` (caminhando no sentido horário no anel).
3. Se nenhum nó tiver `pos >= posicaoChave`, dê a volta no anel e retorne o primeiro nó (`nosOrdenados[0].id`).

## Dica

Use `const encontrado = nosOrdenados.find((n) => n.pos >= posicaoChave); return (encontrado ?? nosOrdenados[0]).id;`.

## Resultado esperado

```text
Modulo (3 -> 4 nós): 5 de 6 chaves movidas
Consistent Ring (3 -> 4 nós): 1 de 6 chaves movidas
```
