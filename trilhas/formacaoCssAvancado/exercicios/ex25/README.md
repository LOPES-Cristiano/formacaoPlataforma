# Exercício 25 — Scroll-Driven Animations (animation-timeline: scroll() e view())

## Objetivo
Criar uma barra de progresso de leitura vinculada à rolagem da página e revelar blocos conforme entram na tela usando CSS puro.

## Conceito (Aprenda antes de codar)
Com `animation-timeline: scroll()`, o progresso de uma animação `@keyframes` é controlado pela posição da barra de rolagem (0% no topo, 100% no fundo) — zero JavaScript, rodando direto na thread do compositor!

## O que fazer
1. Crie `@keyframes crescer-barra { from { transform: scaleX(0); } to { transform: scaleX(1); } }`.
2. Na `.barra-leitura`, aplique `transform-origin: left`, `animation: crescer-barra linear both` e `animation-timeline: scroll()`.
3. Nos `.bloco`, adicione `animation: revelar linear both; animation-timeline: view(); animation-range: entry 0% cover 35%;`.

## Dica
Role a página no preview para ver a barra no topo acompanhar exatamente a leitura!

## Resultado esperado
Barra fixa no topo que cresce de 0% a 100% conforme o scroll e blocos que surgem suavemente ao entrar na viewport.
