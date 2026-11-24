# Exercício 10 — Circuit Breaker, Timeouts & Resiliência

## Objetivo

Implementar a máquina de estados de um **Circuit Breaker** (`CLOSED` → `OPEN` → `HALF_OPEN`) para interromper chamadas a um serviço degradado e evitar falhas em cascata.

## Conceito

Quando um microsserviço dependente fica lento ou fora do ar, continuar enviando requisições esgota threads e derruba todo o sistema (**falha em cascata**). O **Circuit Breaker** conta falhas consecutivas: ao atingir o limite, abre o circuito (`OPEN`) e falha rápido (**fail-fast**) até o cooldown expirar.

## O que fazer

1. Complete `executar(sucessoSimulado)` na máquina de estados do Circuit Breaker.
2. Se `estado === 'OPEN'`, retorne `'BLOCKED (OPEN)'` imediatamente sem chamar o serviço.
3. Se `sucessoSimulado === true`, zere `falhasConsecutivas`, defina `estado = 'CLOSED'` e retorne `'OK'`.
4. Se `sucessoSimulado === false`, incremente `falhasConsecutivas`; se atingir `limiteFalhas`, mude `estado = 'OPEN'` e retorne `'FAIL -> OPEN'`, senão retorne `'FAIL'`.

## Dica

Verifique `if (estado === 'OPEN') return 'BLOCKED (OPEN)';` logo no início de `executar`.

## Resultado esperado

```text
Chamada 1 -> FAIL
Chamada 2 -> FAIL
Chamada 3 -> FAIL -> OPEN
Chamada 4 -> BLOCKED (OPEN)
Chamada 5 -> BLOCKED (OPEN)
```
