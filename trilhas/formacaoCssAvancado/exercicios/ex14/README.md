# Exercício 14 — Shorthand transition Múltipla e Performance na GPU

## Objetivo
Escrever transições compostas com durações e delays diferentes por propriedade, priorizando `transform` e `opacity` para 60fps.

## Conceito (Aprenda antes de codar)
Você pode animar propriedades com tempos e atrasos distintos na mesma regra: `transition: transform 0.3s ease, opacity 0.25s ease 0.1s, box-shadow 0.35s ease;`. Evite animar `top`, `left`, `width` ou `margin` (causam *reflow*); prefira sempre `transform` e `opacity`.

## O que fazer
1. Configure `transition` composta no `.item` com tempos diferentes para `transform`, `box-shadow` e `border-color`.
2. Na `.legenda`, inicie com `opacity: 0; transform: translateY(8px)` e anime com delay de `0.08s` quando o card pai receber `:hover`.
3. No `.item:hover`, eleve o card com `transform: translateY(-8px) scale(1.02)`.

## Dica
A ordem dos números no shorthand `transition` é sempre: **duração** primeiro, **delay** depois (`0.3s 0.1s`).

## Resultado esperado
Card que sobe suavemente no hover enquanto a legenda interna aparece logo em seguida com delay coreografado.
