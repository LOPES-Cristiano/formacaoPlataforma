# Exercício 02 — Cascata, Herança & Especificidade na Prática

## Objetivo
Entender como o navegador decide qual regra CSS vence usando **cascata** (ordem de leitura), **herança** (propriedades herdadas do elemento pai) e **especificidade** `(id, class, tag)` sem recorrer a `!important`.

## Conceito (Aprenda antes de codar)
Quando duas regras apontam para o mesmo elemento HTML, o CSS calcula a especificidade como um placar `(IDs, Classes/Atributos/Pseudo-classes, Tags)`:
- `#cta-principal` vale `(1, 0, 0)`
- `.btn.btn-alerta` vale `(0, 2, 0)`
- `.btn` vale `(0, 1, 0)`
- `button` vale `(0, 0, 1)`
Em caso de empate, vence a regra que aparece **por último** no arquivo (cascata). Já propriedades como `font-family` e `color` são herdadas automaticamente de `body` para os filhos, exceto em elementos de formulário como `<button>`, que precisam de `font-family: inherit`.

## O que fazer
### No HTML (`index.html`)
1. No botão de ação, adicione a classe conflitante `btn-destaque` junto com `btn` (`class="btn btn-destaque"`) e adicione `id="cta-principal"` para testar o peso de ID vs classe.
2. No bloco `<aside>`, adicione a classe `aviso-urgente` além de `aviso` (`class="aviso aviso-urgente"`) para testar a ordem da cascata entre duas classes de mesmo peso.

### No CSS (`style.css`)
1. Aproveite a herança configurada no `body` fazendo `button` usar `font-family: inherit` e `color: inherit`.
2. Reordene ou ajuste as regras `.aviso` e `.aviso-urgente` para que `.aviso-urgente` vença na cascata sem usar `!important`.
3. Observe por que `#cta-principal` vence `.btn` e `.btn-destaque` mesmo estando declarado antes no CSS, e ajuste sua cor de fundo para `#22c55e` com texto `#0f172a`.

## Dica
Nunca use `!important` para "consertar" um conflito de seletores: quase sempre basta entender a ordem da cascata ou reduzir a especificidade excessiva.

## Resultado esperado
Um botão principal verde (`#22c55e`) herdando a fonte do `body` e um card de aviso urgente com borda e destaque âmbar (`#f59e0b`), tudo resolvido por especificidade e cascata limpas.
