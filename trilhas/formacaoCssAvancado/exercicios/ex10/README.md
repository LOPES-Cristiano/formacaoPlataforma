# Exercício 10 — Shorthands de background, Gradientes Múltiplos e outline-offset

## Objetivo
Combinar múltiplos gradientes no mesmo `background`, aplicar gradiente em texto (`background-clip: text`) e criar foco elegante com `outline-offset`.

## Conceito (Aprenda antes de codar)
A propriedade `background` aceita várias camadas separadas por vírgula (a primeira fica por cima). Com `background-clip: text` + `color: transparent`, o texto herda qualquer gradiente. Já `outline` + `outline-offset` cria anéis de foco sem deslocar o layout (diferente de `border`).

## O que fazer
1. No `.titulo-gradiente`, aplique `background: linear-gradient(90deg, #38bdf8, #a855f7, #ec4899)`, `background-clip: text` e `color: transparent`.
2. No `.banner`, combine um `radial-gradient` translúcido sobre um `linear-gradient` escuro.
3. No `.btn-foco:focus-visible` e `:hover`, aplique `outline: 2px solid #38bdf8` com `outline-offset: 4px`.

## Dica
Use também `-webkit-background-clip: text` junto de `background-clip: text` para máxima compatibilidade.

## Resultado esperado
Banner com fundo em camadas de gradiente, título com texto em gradiente vibrante e botão com anel `outline-offset` destacado.
