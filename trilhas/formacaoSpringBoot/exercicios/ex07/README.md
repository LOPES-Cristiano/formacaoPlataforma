# Transações e Concorrência no Controle de Estoque

## Objetivo

Garantir atomicidade na baixa de estoque impedindo saldo negativo em vendas concorrentes.

## O que fazer

1. Analise a implementação arquitetural no editor Java.
2. Execute o código e experimente alterar os cenários de entrada.

## Resultado esperado

```text
Venda 1: OK (restam 2)
Venda 2: BLOQUEADA (estoque insuficiente)
```
