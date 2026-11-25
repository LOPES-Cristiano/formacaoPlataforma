# Exercício 12 — Recortes e Máscaras (clip-path e mask-image)

## Objetivo
Recortar elementos em formas geométricas com `clip-path: polygon(...)` e criar bordas com fade suave em listas usando `mask-image`.

## Conceito (Aprenda antes de codar)
`clip-path` define qual região do elemento fica visível (polígonos, círculos, elipses) e pode ser animado com `transition`. Já `mask-image: linear-gradient(...)` controla a transparência pixel a pixel, ideal para criar efeito de fade-out elegante no final de carrosséis e listas.

## O que fazer
1. No `.hexagono`, aplique `clip-path: polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)`.
2. No `.reveal-card`, recorte inicialmente com `clip-path: circle(35% at 50% 50%)` e expanda para `circle(75% at 50% 50%)` no `:hover`.
3. Na `.lista-fade`, aplique `mask-image: linear-gradient(to bottom, black 60%, transparent 100%)`.

## Dica
Para animar `clip-path`, use sempre a mesma função geométrica (ex.: `circle()` para `circle()`).

## Resultado esperado
Um hexágono recortado, um card com revelação circular no hover e uma lista com desvanecimento suave no fundo.
