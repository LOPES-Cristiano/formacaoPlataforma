# Exercício 04 — Display (`block`, `inline`, `inline-block`) & Fluxo Normal do HTML

## Objetivo
Compreender o fluxo normal do HTML e dominar quando usar `block`, `inline` e `inline-block` para alinhar itens de navegação e badges de status.

## Conceito (Aprenda antes de codar)
No fluxo normal, cada tag HTML nasce com um `display` padrão:
- **`block`** (`<ul>`, `<li>`, `<p>`): ocupa 100% da largura disponível e quebra linha antes e depois.
- **`inline`** (`<a>`, `<span>`): flui na mesma linha, mas **ignora `width`, `height` e `margin` vertical**.
- **`inline-block`**: o melhor dos dois mundos para componentes de linha — fica lado a lado como `inline`, mas aceita `padding`, `width`, `height` e `margin` vertical como `block`.

## O que fazer
### No HTML (`index.html`)
1. Envolva os links de navegação dentro de `<nav class="topbar-nav">` usando uma lista semântica `<ul>` com itens `<li>` e `<a>`.
2. Adicione `<span class="badge-status">Ao vivo</span>` ao lado do título da seção para praticar alinhamento com `inline-block`.

### No CSS (`style.css`)
1. Remova os marcadores da lista (`.topbar-nav ul { list-style: none; }`) e transforme os `<li>` de `block` para `display: inline-block` com `margin-right: 8px`.
2. Nos links `.topbar-nav a`, aplique `display: inline-block`, `padding: 8px 14px` e `border-radius: 8px` para que o `padding` vertical funcione corretamente.
3. Estilize `.badge-status` com `display: inline-block`, `padding: 4px 10px`, fundo `#22c55e` e texto `#0f172a`.

## Dica
Se um `<span>` ou `<a>` parecer "ignorar" seu `padding-top`, `height` ou `margin-bottom`, verifique se ele ainda está com `display: inline`.

## Resultado esperado
Uma barra de navegação horizontal com links clicáveis bem espaçados e um badge verde alinhado perfeitamente ao lado do título.
