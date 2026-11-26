# Exercício 16 — Card 3D Flip em CSS Puro (perspective e preserve-3d)

## Objetivo
Construir um cartão interativo com frente e verso que gira 180 graus no eixo Y usando espaço 3D real do CSS.

## Conceito (Aprenda antes de codar)
Para um efeito 3D real no navegador, precisamos de 3 peças: (1) `perspective: 1000px` no container pai; (2) `transform-style: preserve-3d` no elemento que gira; (3) `backface-visibility: hidden` nas duas faces, com a face traseira pré-rotacionada em `rotateY(180deg)`.

## O que fazer
1. Adicione `perspective: 1000px` em `.flip-scene`.
2. Adicione `transform-style: preserve-3d` e `transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)` em `.flip-card`.
3. Em `.flip-scene:hover .flip-card`, aplique `transform: rotateY(180deg)`.
4. Em `.face`, aplique `backface-visibility: hidden`; em `.verso`, aplique `transform: rotateY(180deg)`.

## Dica
Sem `backface-visibility: hidden`, você verá a frente espelhada atravessando o verso durante o giro.

## Resultado esperado
Ao passar o mouse sobre o cartão, ele gira suavemente em 3D revelando o verso com informações adicionais.
