# Exercício 27 — Container Queries (@container e Unidades cqi)

## Objetivo
Criar um componente de card que muda de layout (vertical → horizontal) com base na largura do seu **container pai**, não da janela inteira.

## Conceito (Aprenda antes de codar)
Media queries (`@media`) olham para a tela inteira; **Container Queries (`@container`)** olham para o espaço real disponível onde o componente foi colocado (ex.: sidebar estreita vs. área principal larga). Basta declarar `container-type: inline-size;` no pai.

## O que fazer
1. Adicione `container-type: inline-size;` em `.card-wrapper`.
2. Por padrão, mantenha `.produto-card` em coluna (`flex-direction: column`).
3. Dentro de `@container (min-width: 360px)`, mude `.produto-card` para `flex-direction: row; align-items: center;`.

## Dica
O mesmo componente `.produto-card` aparecerá vertical na coluna estreita e horizontal na coluna larga — simultaneamente!

## Resultado esperado
Dois containers lado a lado renderizando o mesmo HTML em layout horizontal (no espaço largo) e vertical (no espaço estreito).
