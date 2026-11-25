# Exercício 03 — box-shadow em Camadas (Elevação Realista, Glow e Inset)

## Objetivo
Construir sombras realistas combinando múltiplas camadas separadas por vírgula, controlando `offset-x`, `offset-y`, `blur`, `spread` e `inset`.

## Conceito (Aprenda antes de codar)
A sintaxe completa é `box-shadow: [inset] offset-x offset-y blur spread cor`. Sombras profissionais raramente usam apenas 1 camada: empilhar uma sombra curta/nítida (contato) + uma sombra longa/difusa (ambiente) cria profundidade realista. Já `inset` projeta a sombra para dentro do elemento.

## O que fazer
1. No `.elevacao`, adicione 3 camadas de sombra combinando contato curto e difusão ampla.
2. No `.neon`, crie um efeito glow com 2 camadas (uma borda interna sutil `inset` + brilho externo colorido).
3. No `.pressionado`, use `inset` duplo para simular um botão afundado na superfície.

## Dica
Separe cada camada de sombra com vírgula dentro da mesma propriedade `box-shadow`.

## Resultado esperado
Três cartões exibindo elevação realista multi-camada, brilho neon colorido e efeito de profundidade interna (`inset`).
