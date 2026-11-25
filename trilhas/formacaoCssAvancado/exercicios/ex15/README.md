# Exercício 15 — Microinterações de UI (Switch Toggle + Floating Label)

## Objetivo
Construir dois componentes clássicos de Design System — um Toggle Switch animado e um Input com Floating Label — usando 100% CSS.

## Conceito (Aprenda antes de codar)
Combinando `:checked`, `+` (irmão adjacente), `:placeholder-shown` e `transition`, você cria microinterações táteis que normalmente as pessoas acham que exigem JavaScript.

## O que fazer
1. Estilize `.switch-track` e a bolinha `.switch-track::after`; quando `input:checked + .switch-track` estiver ativo, mude o fundo para `#10b981` e mova a bolinha com `translateX(24px)`.
2. No `.field`, posicione a `label` sobre o input e use `input:focus + label, input:not(:placeholder-shown) + label` para subir e reduzir a label.

## Dica
Coloque `placeholder=" "` (um espaço) no input HTML para que `:placeholder-shown` funcione corretamente.

## Resultado esperado
Switch clicável que desliza suavemente e campo de texto cuja label flutua para cima ao focar ou digitar.
