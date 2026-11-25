# Exercício 22 — Escala Fluida com clamp(), min(), max() e aspect-ratio

## Objetivo
Substituir dezenas de breakpoints de tipografia e espaçamento por funções matemáticas fluidas (`clamp()`) e manter proporção fixa com `aspect-ratio`.

## Conceito (Aprenda antes de codar)
`clamp(min, ideal, max)` trava um valor entre um piso e um teto, escalando suavemente no meio (ex.: `font-size: clamp(1.5rem, 4vw, 3rem)`). Já `aspect-ratio: 16 / 9` garante proporção exata em vídeos e capas sem hack de `padding-top: 56.25%`.

## O que fazer
1. No `.hero-fluid`, use `padding: clamp(1.5rem, 5vw, 4rem)` e `width: min(100%, 640px)`.
2. No `h1`, aplique `font-size: clamp(1.4rem, 4.5vw, 2.75rem)`.
3. No `.capa-video`, aplique `aspect-ratio: 16 / 9`.

## Dica
Redimensione o painel de preview para ver o título e o padding escalarem de forma contínua e controlada!

## Resultado esperado
Hero fluido que se adapta suavemente a qualquer largura com card de mídia em proporção exata 16:9.
