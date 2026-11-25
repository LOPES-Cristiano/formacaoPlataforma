# Exercício 05 — CSS Nesting Nativo (&) sem Pré-processador

## Objetivo
Escrever estilos aninhados usando CSS Nesting nativo com o seletor `&`, incluindo pseudo-classes e `@media` dentro do próprio componente.

## Conceito (Aprenda antes de codar)
O CSS moderno suporta **Nesting nativo** diretamente no navegador (sem Sass/SCSS). Dentro de `.card { ... }`, você pode aninhar `h2 { ... }`, `&:hover { ... }`, `& .badge { ... }` e até `@media (max-width: 500px) { ... }`, mantendo todo o estilo do componente coeso em um só bloco.

## O que fazer
1. Dentro de `.profile-card`, aninhe os estilos de `.avatar`, `.nome`, `.cargo` e `.acao`.
2. Use `&:hover` dentro de `.profile-card` para destacar a borda e elevar o card.
3. Dentro de `.acao`, aninhe `&:hover` e `&:active` para feedback de clique.

## Dica
Sempre use `&` ao anexar pseudo-classes (`&:hover`, `&:focus`) ou modificadores (`&.destaque`).

## Resultado esperado
Um card de perfil estilizado inteiramente com CSS Nesting nativo, respondendo suavemente ao hover e clique.
