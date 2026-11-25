# Exercício 06 — Seletores Modernos: :has(), :is(), :where() e :not()

## Objetivo
Estilizar elementos pais com base no estado dos filhos usando `:has()` (o 'seletor de pai' do CSS) e reduzir repetição com `:is()`.

## Conceito (Aprenda antes de codar)
`:has()` revolucionou o CSS ao permitir regras como `.plano:has(input:checked)` — o card inteiro muda de cor e sombra quando o radio/checkbox interno é marcado, **sem uma única linha de JavaScript**. Já `:is(h1, h2, h3)` agrupa seletores mantendo especificidade, enquanto `:where()` tem especificidade zero.

## O que fazer
1. Use `.plano:has(input:checked)` para mudar a borda para `#38bdf8`, o fundo e adicionar `box-shadow` ao plano selecionado.
2. Use `.plano:has(input:checked) .tag` para destacar o selo interno do plano ativo.
3. Use `.plano:not(:has(input:checked))` para reduzir levemente a opacidade dos planos não selecionados.

## Dica
Clique nos cartões no preview para ver o `:has(input:checked)` reagir instantaneamente sem JS!

## Resultado esperado
Três cartões selecionáveis onde apenas o plano marcado fica em destaque luminoso usando CSS puro.
