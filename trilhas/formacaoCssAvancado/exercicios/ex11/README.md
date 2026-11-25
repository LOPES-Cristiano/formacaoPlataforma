# Exercício 11 — Profundidade 3D em Camadas (translateZ + Tilt)

## Objetivo
Criar sensação de parallax interno elevando elementos filhos no eixo Z (`translateZ`) enquanto o card inclina em `rotateX`/`rotateY`.

## Conceito (Aprenda antes de codar)
Quando um container tem `transform-style: preserve-3d`, seus filhos podem 'flutuar' à frente dele usando `transform: translateZ(36px)`. Ao inclinar o card pai com `rotateX(8deg) rotateY(-8deg)`, os filhos parecem descolar fisicamente do fundo.

## O que fazer
1. Configure `perspective: 900px` no `.palco` e `transform-style: preserve-3d` no `.card-3d`.
2. No `.card-3d:hover`, incline com `transform: rotateX(10deg) rotateY(-10deg)`.
3. Nos filhos `.chip` e `.titulo-3d`, aplique `transform: translateZ(40px)` para criar profundidade real.

## Dica
Aumentar a sombra do card no hover reforça ainda mais a ilusão de elevação 3D.

## Resultado esperado
Card estilo cartão bancário que inclina em 3D no hover enquanto o título e o selo flutuam à frente do fundo.
