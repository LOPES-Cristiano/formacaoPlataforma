# Exercício 05 — Unidades (`px`, `rem`, `em`, `%`, `dvh`) & Escala Tipográfica

## Objetivo
Combinar unidades absolutas e relativas no HTML e CSS para construir uma página que ocupa a viewport inteira (`100dvh`) com tipografia consistente (`rem`) e botões proporcionais ao próprio texto (`em`).

## Conceito (Aprenda antes de codar)
- **`px`**: unidade fixa (ideal para bordas finas como `1px solid`).
- **`rem`**: relativo ao `font-size` do elemento raiz `<html>` (padrão `16px`). Garante escala global e respeita preferências de acessibilidade do usuário.
- **`em`**: relativo ao `font-size` do **próprio elemento** (ou pai). Excelente para `padding` de botões, pois se você aumentar a fonte do botão, o respiro interno cresce junto!
- **`%`**: relativo ao elemento pai (ótimo para larguras fluidas com `max-width`).
- **`dvh`** (Dynamic Viewport Height): altura dinâmica da tela, evitando cortes causados pela barra de endereço em navegadores mobile.

## O que fazer
### No HTML (`index.html`)
1. Complete a `<section class="artigo">` adicionando um `<h1>`, um parágrafo `<p class="lead">` e um `<small>`.
2. Adicione `<button class="btn-escala" type="button">Explorar Escala</button>` dentro da seção.

### No CSS (`style.css`)
1. Defina `font-size: 16px` no seletor `html` como base explícita do `rem`.
2. Em `.pagina`, aplique `min-height: 100dvh` e em `.artigo` use `width: 90%` com `max-width: 42rem`.
3. Use `rem` para `h1` (`2rem`) e `.lead` (`1.125rem`).
4. Em `.btn-escala`, defina `font-size: 1.1rem` e `padding: 0.75em 1.5em` para que o padding escale automaticamente com a fonte do botão.

## Dica
Use `rem` para espaçamentos de layout e tamanhos de fonte; reserve `em` para propriedades internas de componentes que devem acompanhar o tamanho do próprio texto (como `padding` de botões e ícones).

## Resultado esperado
Uma página centralizada que preenche toda a altura visível (`100dvh`), com hierarquia tipográfica clara em `rem` e um botão cujo preenchimento interno é proporcional em `em`.
