# Exercício 20 — Acessibilidade em Movimento (prefers-reduced-motion)

## Objetivo
Garantir que animações intensas respeitem usuários que ativaram 'reduzir movimento' no sistema operacional sem quebrar a interface.

## Conceito (Aprenda antes de codar)
Pessoas com distúrbios vestibulares podem sentir desconforto com animações de zoom/rotação/parallax. A media query `@media (prefers-reduced-motion: reduce)` permite desativar ou simplificar transições e animações, mantendo a UI 100% funcional.

## O que fazer
1. Crie uma animação `@keyframes pulsar` aplicada ao `.alerta-vivo`.
2. Adicione o bloco `@media (prefers-reduced-motion: reduce)` reduzindo `animation-duration` e `transition-duration` para `0.01ms` e `animation-iteration-count: 1`.
3. Mantenha o contraste e o destaque visual estático da borda mesmo quando o movimento estiver reduzido.

## Dica
Usar `0.01ms` com `iteration-count: 1` em vez de `animation: none` garante que eventos `animationend` e estados finais `forwards` continuem funcionando.

## Resultado esperado
Elemento animado normalmente no modo padrão e protegido por uma regra global acessível para `prefers-reduced-motion: reduce`.
