# Exercício 16 — Acordeão Suave sem Gambiarra (grid-template-rows: 0fr → 1fr)

## Objetivo
Animar a abertura e fechamento de conteúdo com altura dinâmica (`auto`) usando CSS Grid sem depender de `max-height` arbitrário.

## Conceito (Aprenda antes de codar)
Animar `height: 0` para `height: auto` tradicionalmente falha no CSS. A técnica moderna usa `display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.35s ease;` no wrapper, passando para `1fr` quando aberto (com `overflow: hidden` no filho direto).

## O que fazer
1. No `.conteudo-wrap`, configure `display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.35s ease;`.
2. No `.conteudo-inner`, adicione `overflow: hidden`.
3. Quando `.acordeao:has(input:checked) .conteudo-wrap` estiver ativo, mude para `grid-template-rows: 1fr`.

## Dica
Note como estamos combinando duas técnicas modernas: `:has(input:checked)` + `grid-template-rows: 0fr -> 1fr`!

## Resultado esperado
Acordeão clicável que expande e recolhe suavemente exatamente até a altura real do texto interno.
