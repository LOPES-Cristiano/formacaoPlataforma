# Exercício 24 — Desafio Final — Vitrine Interativa 100% CSS Avançado

## Objetivo
Combinar CSS Nesting, `:has()`, `box-shadow` multi-camada, `border-radius`, `clamp()`, `@container`, animações escalonadas e `prefers-reduced-motion` em uma vitrine moderna.

## Conceito (Aprenda antes de codar)
Este desafio reúne todo o repertório da trilha em um mini-sistema de UI sem JavaScript: seleção interativa de tema/filtro com `:has()`, cards fluidos com sombras em camadas e entrada escalonada acessível.

## O que fazer
1. Use `clamp()` no título da vitrine e `box-shadow` em camadas nos `.showcase-card`.
2. Use CSS Nesting nativo com `&:hover` para elevar os cards com `transform` e destacar a borda.
3. Use `.vitrine:has(#modo-compacto:checked)` para alternar o espaçamento e `border-radius` dos cards.
4. Adicione entrada escalonada (`--i`) nos cards e proteja com `@media (prefers-reduced-motion: reduce)`.

## Dica
Combine tudo que aprendeu nos módulos 1 a 6 — teste alternando o checkbox 'Modo Compacto'!

## Resultado esperado
Vitrine interativa polida com animações fluidas, alternância de densidade via `:has()` e acessibilidade de movimento.
