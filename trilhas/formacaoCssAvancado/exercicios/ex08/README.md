# Exercício 08 — Cascade Layers (@layer) e color-mix() para Design Systems

## Objetivo
Organizar a prioridade do CSS com `@layer` e gerar variações automáticas de hover/borda com `color-mix()` a partir de uma única cor base.

## Conceito (Aprenda antes de codar)
Com `@layer reset, base, components, utilities;`, camadas declaradas depois sempre vencem as anteriores **independente da especificidade interna**. Já `color-mix(in srgb, var(--brand) 20%, transparent)` elimina a necessidade de declarar 10 tons manuais para cada cor.

## O que fazer
1. Declare a ordem `@layer base, components, utilities;` no topo do CSS.
2. Defina `--brand: #6366f1;` no `:root` e use `color-mix(in srgb, var(--brand) 18%, transparent)` como fundo suave do `.alert`.
3. Crie uma classe utilitária `.u-destaque` dentro de `@layer utilities` que sobrescreve o estilo de `.btn` mesmo tendo menor especificidade.

## Dica
Experimente trocar apenas o valor de `--brand` no `:root` e veja todo o componente adaptar fundo, borda e hover automaticamente!

## Resultado esperado
Componentes temáticos gerados dinamicamente por `color-mix()` e prioridade controlada por `@layer`.
