# Exercício 06 — Posicionamento (`relative`, `absolute`, `sticky`) & `z-index`

## Objetivo
Estruturar o HTML corretamente para ancorar elementos flutuantes (`absolute` dentro de `relative`), fixar uma barra de topo durante a rolagem (`sticky`) e controlar empilhamento com `z-index`.

## Conceito (Aprenda antes de codar)
- **`position: relative`**: cria o **contexto de posicionamento** (ancoragem) para filhos absolutos sem tirar o elemento do fluxo normal.
- **`position: absolute`**: tira o elemento do fluxo e o posiciona em relação ao ancestral posicionado mais próximo (ou ao `<body>`, se você esquecer o `relative` no pai!).
- **`position: sticky; top: 0`**: comporta-se como `relative` até atingir o topo da tela, quando passa a grudar durante o scroll.
- **`z-index`**: define a ordem de empilhamento entre elementos posicionados (ex.: a barra `sticky` precisa passar **por cima** dos cards ao rolar).

## O que fazer
### No HTML (`index.html`)
1. Complete `<header class="barra-topo">` com o título da vitrine.
2. Dentro de `<article class="produto-card">`, adicione `<span class="selo-novo">NOVO</span>` como filho direto do card, antes do bloco de conteúdo.

### No CSS (`style.css`)
1. Fixe `.barra-topo` no topo da tela com `position: sticky; top: 0; z-index: 10;`.
2. Transforme `.produto-card` em âncora aplicando `position: relative;`.
3. Posicione `.selo-novo` no canto superior direito do card com `position: absolute; top: 14px; right: 14px;`.

## Dica
Se um elemento com `position: absolute` voar para o canto da janela inteira em vez de ficar dentro do card, quase sempre faltou `position: relative` no container pai.

## Resultado esperado
Ao rolar a página, a `.barra-topo` permanece presa no topo acima dos cards (`z-index: 10`), e o selo `NOVO` fica ancorado no canto superior direito de `.produto-card`.
