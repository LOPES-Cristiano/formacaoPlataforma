# Exercício 01 — Escala Vertical vs. Horizontal

## Objetivo

Simular a capacidade de atendimento de uma arquitetura ao crescer de 1 servidor único para escala vertical (máquina maior) e escala horizontal (vários servidores atrás de um Load Balancer).

## Conceito

Quando o tráfego explode, existem dois caminhos clássicos: **Escala Vertical (Scale Up)** — comprar CPU e RAM mais potentes na mesma máquina, simples porém com teto físico e ponto único de falha — e **Escala Horizontal (Scale Out)** — distribuir a carga entre várias máquinas iguais com um Load Balancer na frente, ganhando elasticidade e tolerância a falhas.

## O que fazer

1. Implemente a função `avaliarCapacidade(rpsAtual, servidores, rpsPorServidor)` retornando `{ capacidadeTotal, utilizacaoPct, saturado }`.
2. Calcule `capacidadeTotal = servidores * rpsPorServidor` e `utilizacaoPct = Math.round((rpsAtual / capacidadeTotal) * 100)`.
3. Defina `saturado = utilizacaoPct > 85` (acima de 85% a latência p95 dispara).
4. Execute os 3 cenários já preparados no arquivo e imprima o diagnóstico formatado.

## Dica

Use `Math.round((rpsAtual / capacidadeTotal) * 100)` para arredondar o percentual e compare com `> 85`.

## Resultado esperado

```text
1 servidor (base): cap=1000 req/s | uso=25% | status=OK
1 servidor (pico): cap=1000 req/s | uso=240% | status=SATURADO
3 servidores (horizontal): cap=3000 req/s | uso=80% | status=OK
```
