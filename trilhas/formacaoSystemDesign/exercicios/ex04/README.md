# Exercício 04 — Estratégias de Cache (Cache-Aside & TTL)

## Objetivo

Implementar o padrão **Cache-Aside** com **TTL (Time-To-Live)** para reduzir consultas repetidas ao banco de dados e medir a taxa de acerto (**Cache Hit Ratio**).

## Conceito

No padrão **Cache-Aside (Lazy Loading)**, a aplicação consulta primeiro o cache (ex.: Redis). Se achar (**HIT**), responde em ~1 ms sem tocar no banco. Se não achar ou estiver expirado (**MISS**), lê no banco (~40 ms), grava no cache com um `TTL` e devolve o resultado.

## O que fazer

1. Complete `buscarProduto(id, agoraMs)` usando o `Map` `cache` que guarda `{ valor, expiraEm }`.
2. Se a chave existir no `cache` e `agoraMs < entrada.expiraEm`, incremente `hits` e retorne `{ origem: 'CACHE', valor: entrada.valor }`.
3. Caso contrário, incremente `misses`, busque em `banco[id]`, salve no `cache` com `expiraEm = agoraMs + ttlMs` e retorne `{ origem: 'DB', valor }`.

## Dica

Verifique `const item = cache.get(id); if (item && agoraMs < item.expiraEm) { ... }` antes de consultar `banco[id]`.

## Resultado esperado

```text
t=0ms | p1 -> DB (Teclado Mecânico)
t=100ms | p1 -> CACHE (Teclado Mecânico)
t=200ms | p2 -> DB (Monitor 4K)
t=600ms | p1 -> DB (Teclado Mecânico)
Hits: 1 | Misses: 3 | Hit Ratio: 25%
```
