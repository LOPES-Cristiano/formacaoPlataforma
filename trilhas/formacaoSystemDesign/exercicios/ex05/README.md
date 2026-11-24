# Exercício 05 — CDN & Edge Caching

## Objetivo

Simular roteamento geográfico para o **PoP (Point of Presence)** mais próximo do usuário e calcular a economia de latência entre buscar no Edge vs. na Origem.

## Conceito

A velocidade da luz limita o quão rápido um pacote atravessa continentes. Uma **CDN** espalha servidores **Edge** pelo mundo todo: arquivos estáticos e páginas em cache são entregues a ~15 ms em vez de cruzar o oceano até a origem (~180 ms).

## O que fazer

1. Complete `resolverRequisicaoCdn(regiaoUsuario, caminho)`.
2. Use `latenciaEdge[regiaoUsuario]` se `caminho` estiver presente em `cacheEdge`.
3. Se não estiver em `cacheEdge`, adicione o caminho ao `Set` `cacheEdge` (aquecendo o Edge) e retorne `{ origem: 'ORIGIN', latenciaMs: latenciaOrigem[regiaoUsuario] }`.
4. Se já estiver em `cacheEdge`, retorne `{ origem: 'EDGE', latenciaMs: latenciaEdge[regiaoUsuario] }`.

## Dica

Use `cacheEdge.has(caminho)` para verificar HIT no Edge e `cacheEdge.add(caminho)` após buscar na origem.

## Resultado esperado

```text
BR /hero.webp -> ORIGIN (185ms)
BR /hero.webp -> EDGE (18ms)
EU /hero.webp -> EDGE (14ms)
JP /app.js -> ORIGIN (240ms)
JP /app.js -> EDGE (12ms)
```
