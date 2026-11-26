# Exercício 29 — Projeto UI — Card com Borda Iluminada (conic-gradient Animado)

## Objetivo
Construir o famoso efeito de borda luminosa giratória estilo Linear/Vercel usando `@property`, `conic-gradient` e `box-shadow` multi-camada.

## Conceito (Aprenda antes de codar)
Registrando uma variável CSS tipada com `@property --angulo { syntax: '<angle>'; initial-value: 0deg; inherits: false; }`, o navegador consegue **animar um gradiente** suavemente de `0deg` a `360deg`!

## O que fazer
1. Declare `@property --angulo` com `syntax: '<angle>'`, `initial-value: 0deg` e `inherits: false`.
2. Crie `@keyframes girar { to { --angulo: 360deg; } }`.
3. No `.glow-border`, use `padding: 2px`, `background: conic-gradient(from var(--angulo), #38bdf8, #a855f7, #ec4899, #38bdf8)` e `animation: girar 4s linear infinite`.

## Dica
A borda brilhante nasce do `padding: 2px` no wrapper externo expondo o `conic-gradient` atrás do `.glow-inner` escuro!

## Resultado esperado
Card escuro premium com feixe de luz colorido percorrendo toda a borda continuamente.
