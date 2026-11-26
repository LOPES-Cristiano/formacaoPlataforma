# Exercício 19 — Curvas de Tempo (cubic-bezier e steps())

## Objetivo
Comparar curvas de aceleração (`linear`, `ease-out`, `cubic-bezier` elástico e `steps()`) para dar personalidade às animações.

## Conceito (Aprenda antes de codar)
`cubic-bezier(x1, y1, x2, y2)` permite valores de `y` acima de `1` (ex.: `cubic-bezier(0.34, 1.56, 0.64, 1)`), criando um efeito mola (*overshoot*). Já `steps(6)` divide a animação em saltos discretos — perfeito para cursores piscando, relógios ou efeito máquina de escrever.

## O que fazer
1. Na `.barra.linear`, use `transition: transform 0.8s linear`.
2. Na `.barra.elastica`, use `transition: transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)`.
3. Na `.barra.passos`, use `transition: transform 0.8s steps(5)`.
4. No `.pista:hover .barra`, mova todas com `transform: translateX(220px)` e observe a diferença.

## Dica
Passe o mouse sobre a área `.pista` para disparar as 3 barras ao mesmo tempo e comparar o ritmo.

## Resultado esperado
Três barras correndo simultaneamente no hover: uma constante, uma com efeito mola e uma avançando em 5 saltos discretos.
