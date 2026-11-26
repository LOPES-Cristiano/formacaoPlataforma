# Exercício 03 — Box Model & `box-sizing: border-box` vs `content-box`

## Objetivo
Visualizar na prática a diferença entre `content-box` (padrão histórico do navegador) e `border-box` (padrão moderno) comparando duas caixas irmãs de mesma largura declarada (`280px`).

## Conceito (Aprenda antes de codar)
No **Box Model** clássico (`box-sizing: content-box`), `width: 280px` define apenas a largura do conteúdo interno. Quando você soma `padding: 24px` (48px nos dois lados) e `border: 6px` (12px nos dois lados), a caixa passa a ocupar `340px` reais — causando quebras de layout e vazamentos!
Com `box-sizing: border-box`, `width: 280px` passa a incluir conteúdo + padding + borda, garantindo que a caixa ocupe exatamente `280px`.

## O que fazer
### No HTML (`index.html`)
1. Complete o primeiro painel adicionando a classe `caixa-antiga` (`class="caixa caixa-antiga"`).
2. Complete o segundo painel adicionando a classe `caixa-moderna` (`class="caixa caixa-moderna"`).

### No CSS (`style.css`)
1. Na regra compartilhada `.caixa`, defina `width: 280px`, `padding: 24px` e `border: 6px solid #38bdf8`.
2. Em `.caixa-antiga`, explicite `box-sizing: content-box` e troque a cor da borda para `#ef4444` (vermelho) para indicar o vazamento além da régua de `280px`.
3. Em `.caixa-moderna`, aplique `box-sizing: border-box` e troque a cor da borda para `#22c55e` (verde) para alinhar exatamente com a guia de `280px`.

## Dica
É exatamente por causa desse comportamento que todo reset CSS moderno começa com `*, *::before, *::after { box-sizing: border-box; }`.

## Resultado esperado
Uma guia visual de `280px` acima das caixas: a `.caixa-antiga` (`content-box`) ultrapassará a guia chegando a `340px`, enquanto a `.caixa-moderna` (`border-box`) ficará alinhada milimetricamente aos `280px`.
