# Exercício 08 — Filas de Mensagens & Dead-Letter Queue

## Objetivo

Processar eventos de uma fila assíncrona com **política de retentativas** e encaminhar mensagens que falham repetidamente para uma **Dead-Letter Queue (DLQ)** sem travar os outros clientes.

## Conceito

Filas de mensagens (SQS, RabbitMQ, Kafka) desacoplam produtores rápidos de consumidores lentos, absorvendo picos (**leveling**). Quando uma mensagem está corrompida (*poison pill*), tentar infinitamente trava o worker — por isso, após `maxTentativas`, ela vai para a **DLQ** para análise posterior.

## O que fazer

1. Complete `processarFila(mensagens, maxTentativas)`.
2. Para cada mensagem `{ id, falhasRestantes }`, tente processar até `maxTentativas` vezes.
3. Se `falhasRestantes < maxTentativas`, ela é concluída com sucesso (adicione `id` em `processadas`).
4. Caso contrário (`falhasRestantes >= maxTentativas`), mova `id` para `dlq`.

## Dica

Compare `msg.falhasRestantes < maxTentativas`: por exemplo, com `maxTentativas = 3`, se falha 2 vezes na 3ª tentativa passa!

## Resultado esperado

```text
Processadas: ped-1, ped-2, ped-4
DLQ: ped-3
```
