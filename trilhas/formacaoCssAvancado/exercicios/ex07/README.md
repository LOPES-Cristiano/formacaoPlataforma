# Exercício 07 — Shorthands de margin e padding (1 a 4 valores + Propriedades Lógicas)

## Objetivo
Dominar a leitura e escrita de `margin` e `padding` com 1, 2, 3 e 4 valores (regra do sentido horário) e usar propriedades lógicas modernas (`margin-inline`, `padding-block`).

## Conceito (Aprenda antes de codar)
No CSS, propriedades de espaçamento aceitam até 4 valores na ordem do relógio: **topo → direita → baixo → esquerda** (`margin: 12px 24px 8px 16px`). Com **2 valores** é `vertical horizontal`; com **3 valores** é `topo horizontal baixo`. Já `margin-inline` (esquerda/direita) e `padding-block` (topo/baixo) simplificam o código e respeitam idiomas RTL.

## O que fazer
1. No `.card-1`, aplique `padding: 20px 32px` (vertical 20px, horizontal 32px) e `margin: 0 auto 20px` (topo 0, laterais auto para centralizar, baixo 20px).
2. No `.card-2`, use 4 valores explícitos em `margin: 16px 8px 24px 32px` e `padding: 12px 28px 20px 16px` para observar a assimetria.
3. No `.card-3`, substitua por propriedades lógicas: `padding-block: 18px`, `padding-inline: 28px` e `margin-inline: auto`.

## Dica
Lembre do acrônimo **TRouBLe** (Top, Right, Bottom, Left) para nunca errar a ordem dos 4 valores.

## Resultado esperado
Três cartões visivelmente distintos demonstrando centralização com 3 valores, espaçamento assimétrico com 4 valores e espaçamento lógico moderno.
