# Exercício 23 — Shorthand animation Completa (fill-mode, direction e play-state)

## Objetivo
Dominar todas as subpropriedades de `animation` em uma única linha e controlar pausa no hover com `animation-play-state`.

## Conceito (Aprenda antes de codar)
O shorthand completo segue: `animation: nome duracao timing delay iteracoes direcao fill-mode;`. Ex.: `animation: flutuar 2.4s ease-in-out 0s infinite alternate both;`. Com `animation-play-state: paused` no `:hover`, você congela a animação exatamente no quadro atual.

## O que fazer
1. Crie `@keyframes flutuar` movendo de `translateY(0)` para `translateY(-14px)` com leve mudança de `box-shadow`.
2. Aplique o shorthand `animation: flutuar 2s ease-in-out infinite alternate both;` no `.planeta`.
3. Adicione `.planeta:hover { animation-play-state: paused; }` para pausar ao passar o mouse.

## Dica
`alternate` faz a animação ir e voltar suavemente sem 'pular' ao reiniciar o ciclo.

## Resultado esperado
Elemento flutuando continuamente para cima e para baixo, pausando exatamente onde está ao passar o mouse.
