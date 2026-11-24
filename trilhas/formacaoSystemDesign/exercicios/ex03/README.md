# Exercício 03 — Contas de Guardanapo (Estimativa de Capacidade)

## Objetivo

Implementar um estimador rápido de capacidade (**Back-of-the-Envelope Estimation**) para transformar usuários ativos diários (DAU) em média de req/s, pico, quantidade de servidores com folga e armazenamento anual.

## Conceito

Antes de desenhar qualquer arquitetura, engenheiros fazem **contas de guardanapo** para descobrir a ordem de grandeza do problema: `86.400 s/dia ≈ 100.000 s/dia`, pico típico de `3x` a média, e margem de segurança de `+30%` de servidores para aguentar deploys e falhas.

## O que fazer

1. Implemente `estimarSistema({ dau, reqPorUsuarioDia, rpsPorServidor, kbPorRegistro })`.
2. Calcule `mediaRps = Math.round((dau * reqPorUsuarioDia) / 86400)` e `picoRps = mediaRps * 3`.
3. Calcule `servidores = Math.ceil((picoRps / rpsPorServidor) * 1.3)` (30% de folga).
4. Calcule `armazenamentoGbAno = Math.round((dau * reqPorUsuarioDia * 365 * kbPorRegistro) / (1024 * 1024))`.

## Dica

Use `Math.round` para `mediaRps` e `armazenamentoGbAno`, e `Math.ceil` para garantir servidores inteiros com folga.

## Resultado esperado

```text
Media: 2315 req/s
Pico (3x): 6945 req/s
Servidores (+30%): 10
Armazenamento/ano: 69619 GB
```
