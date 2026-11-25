# Exercício 02 — border-radius Avançado (4 Cantos e Sintaxe Elíptica / Blobs)

## Objetivo
Controlar cada canto separadamente e usar a barra `/` para criar raios horizontais e verticais independentes (formas orgânicas/blobs).

## Conceito (Aprenda antes de codar)
`border-radius` também segue o sentido horário começando no canto **superior-esquerdo**: `top-left top-right bottom-right bottom-left`. Ao adicionar uma barra `/`, você define **raios horizontais / raios verticais** (ex.: `border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%`), gerando formas orgânicas fluidas sem SVG.

## O que fazer
1. No `.balao`, estilize um balão de chat com `border-radius: 20px 20px 20px 4px` (canto inferior esquerdo pontiagudo).
2. No `.folha`, crie formato de folha com `border-radius: 4px 36px 4px 36px`.
3. No `.blob`, use a sintaxe elíptica com `/` (`border-radius: 38% 62% 58% 42% / 44% 36% 64% 56%`) para criar uma forma orgânica.

## Dica
Para pílulas perfeitas independente da altura do botão, use `border-radius: 9999px`.

## Resultado esperado
Três elementos lado a lado: um balão de chat assimétrico, uma folha estilizada e um blob orgânico com gradiente.
