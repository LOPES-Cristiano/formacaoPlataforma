# Exercício 24 — Stagger Animations (Entrada Escalonada com --i e calc())

## Objetivo
Criar animações de entrada em cascata onde cada item da lista aparece ligeiramente depois do anterior usando variáveis CSS.

## Conceito (Aprenda antes de codar)
Em vez de escrever 10 regras `:nth-child(n)`, basta passar `style="--i: 0"`, `style="--i: 1"` no HTML e calcular o atraso no CSS com `animation-delay: calc(var(--i) * 110ms)`. Usar `animation-fill-mode: both` garante que cada item fique invisível antes do seu delay começar.

## O que fazer
1. Crie `@keyframes entrar` indo de `opacity: 0; transform: translateY(18px)` para `opacity: 1; transform: translateY(0)`.
2. Em `.card-stagger`, aplique `animation: entrar 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;`.
3. Adicione `animation-delay: calc(var(--i) * 120ms);` em `.card-stagger`.

## Dica
Sem `both` (ou `backwards`), os cards apareceriam visíveis antes do delay e só depois sumiriam para animar.

## Resultado esperado
Quatro cartões surgindo um após o outro em ritmo fluido de cascata.
