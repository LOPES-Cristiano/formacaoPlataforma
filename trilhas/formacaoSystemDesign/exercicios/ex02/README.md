# Exercício 02 — Balanceamento de Carga (Load Balancing)

## Objetivo

Construir um roteador **Round-Robin com Health Check** que distribui requisições apenas entre servidores saudáveis e isola automaticamente instâncias fora do ar.

## Conceito

Um **Load Balancer (L4/L7)** fica na entrada do sistema distribuindo tráfego entre múltiplos servidores. Sem **Health Checks**, ele continua enviando requisições para máquinas mortas, gerando erros 502/504. Com Health Check ativo, nós doentes saem da rotação automaticamente.

## O que fazer

1. Complete `criarBalanceador(servidores)` mantendo um índice `cursor` para Round-Robin.
2. Em `proximoServidor()`, filtre apenas os servidores com `saudavel === true`.
3. Se não houver nenhum servidor saudável, retorne `null`.
4. Escolha `ativos[cursor % ativos.length]`, incremente `cursor` e retorne o `id` do servidor.

## Dica

Guarde `let cursor = 0;` dentro de `criarBalanceador`. Ao filtrar `ativos`, use `const escolhido = ativos[cursor % ativos.length]; cursor++;`.

## Resultado esperado

```text
Req 1 -> api-1
Req 2 -> api-2
Req 3 -> api-3
Req 4 -> api-1
[Health Check] api-2 ficou indisponível
Req 5 -> api-3
Req 6 -> api-1
```
