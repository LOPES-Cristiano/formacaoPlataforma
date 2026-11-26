# Exercício 15 — transform 2D e transform-origin (Ordem e Ponto de Pivô)

## Objetivo
Entender como `translate`, `scale`, `rotate` e `skew` se comportam juntos e como `transform-origin` altera o eixo de rotação/escala.

## Conceito (Aprenda antes de codar)
A ordem das funções em `transform` importa: `translateX(40px) rotate(45deg)` produz resultado diferente de `rotate(45deg) translateX(40px)`. Além disso, `transform-origin: left center` muda o pivô do centro padrão (`50% 50%`) para a borda esquerda — essencial para barras de progresso e sublinhados animados.

## O que fazer
1. No `.link-sublinhado::after`, crie uma linha de 2px com `transform: scaleX(0)` e `transform-origin: left` que expande para `scaleX(1)` no `:hover`.
2. No `.ponteiro`, use `transform-origin: bottom center` e gire `rotate(35deg)` no hover.
3. No `.badge-inclinado`, combine `skewX(-12deg) scale(1.05)`.

## Dica
Animar `transform: scaleX()` no lugar de `width` evita recálculo de layout e roda a 60fps na GPU.

## Resultado esperado
Link com sublinhado que cresce da esquerda para a direita, ponteiro girando pela base e selo inclinado.
