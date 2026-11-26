# Exercício 01 — Anatomia HTML Semântica + Seletores CSS (`tag`, `.classe`, `#id`, `[data-*]`)

## Objetivo
Construir uma página com tags semânticas corretas no HTML e conectá-las lado a lado aos quatro principais tipos de seletores CSS: seletor de tag, `.classe`, `#id` e atributo `[data-*]`.

## Conceito (Aprenda antes de codar)
CSS não existe isolado: cada seletor conversa diretamente com a estrutura do HTML.
- **Tag (`header`, `main`)**: estiliza elementos semânticos estruturais pelo nome da tag.
- **Classe (`.card-curso`)**: reutilizável em vários elementos para compartilhar visual de componente.
- **ID (`#rodape`)**: identificador único na página (use com moderação para âncoras ou regiões únicas).
- **Atributo (`[data-nivel="base"]`)**: perfeito para variar estados ou metadados sem poluir o HTML com dezenas de classes.

## O que fazer
### No HTML (`index.html`)
1. Substitua os `<div>` genéricos iniciais pelas tags semânticas `<header>` e `<main>`.
2. Adicione `class="card-curso"` e `data-nivel="base"` no `<article>` do primeiro curso.
3. Adicione `id="rodape"` na tag `<footer>` ao final da página.

### No CSS (`style.css`)
1. Estilize a tag `header` com fundo `#1e293b`, `padding: 20px 24px` e borda inferior `1px solid #334155`.
2. Crie a regra `.card-curso` com fundo `#1e293b`, `border: 1px solid #334155`, `border-radius: 12px` e `padding: 20px`.
3. Use o seletor `[data-nivel="base"]` para destacar o card com `border-left: 4px solid #38bdf8`.
4. Estilize `#rodape` com texto centralizado, `color: #94a3b8` e `margin-top: 32px`.

## Dica
Sempre pergunte: "esse estilo é estrutural da página (`tag`), de um componente reutilizável (`.classe`), de um estado/metadado (`[data-*]`) ou de um elemento único (`#id`)?".

## Resultado esperado
Uma página semanticamente limpa com cabeçalho, card de curso com borda lateral azul-ciano aplicada via `data-nivel="base"` e rodapé discreto centralizado.
