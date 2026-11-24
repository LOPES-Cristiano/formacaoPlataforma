# Exercício 09 — Rate Limiting (Token Bucket)

## Objetivo

Implementar um limitador de taxa **Token Bucket** que permite rajadas controladas até a capacidade do balde, recarrega tokens com o tempo e retorna `429 Too Many Requests` quando o cliente excede o limite.

## Conceito

Um único script mal configurado ou bot pode derrubar sua API para todos os clientes. O algoritmo **Token Bucket** dá a cada cliente um balde com capacidade máxima `capacidade` que recarrega a uma taxa `taxaPorSeg`: se há token, a requisição passa (`200`); se o balde secou, bloqueia imediatamente com `429`.

## O que fazer

1. Complete `permitirRequisicao(agoraSeg)` no `criarTokenBucket(capacidade, taxaPorSeg)`.
2. Recarregue `tokens = Math.min(capacidade, tokens + (agoraSeg - ultimoRefill) * taxaPorSeg)` e atualize `ultimoRefill = agoraSeg`.
3. Se `tokens >= 1`, consuma 1 token (`tokens -= 1`) e retorne `200`.
4. Caso contrário, retorne `429`.

## Dica

Lembre-se de atualizar `ultimoRefill = agoraSeg` antes de checar `if (tokens >= 1)`.

## Resultado esperado

```text
t=0s -> 200
t=0s -> 200
t=0s -> 200
t=0s -> 429
t=2s -> 200
```
