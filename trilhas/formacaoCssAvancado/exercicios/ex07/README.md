# Exercício 07 — Pseudo-elementos Criativos (::before, ::after e Tooltips Puros)

## Objetivo
Criar tooltips animados, ribbons de destaque e numeração automática usando apenas `::before`, `::after` e `attr()`.

## Conceito (Aprenda antes de codar)
Pseudo-elementos `::before` e `::after` permitem injetar camadas visuais sem poluir o HTML. Combinados com `content: attr(data-tooltip)`, você cria tooltips acessíveis e estilizados lendo o próprio atributo HTML.

## O que fazer
1. No `.tooltip-btn::after`, use `content: attr(data-tooltip)` posicionado acima do botão (`bottom: calc(100% + 10px)`), inicialmente invisível (`opacity: 0; transform: translateY(6px)`).
2. No `.tooltip-btn:hover::after` e `:focus-visible::after`, revele o tooltip com `opacity: 1; transform: translateY(0)`.
3. No `.badge-ribbon::before`, crie um detalhe decorativo ou selo 'NOVO' no canto superior direito do card.

## Dica
Todo `::before` / `::after` precisa de `content: ""` (ou `attr(...)`) para ser renderizado pelo navegador.

## Resultado esperado
Botão com tooltip animado ao passar o mouse/focar e card com faixa decorativa gerada por pseudo-elemento.
