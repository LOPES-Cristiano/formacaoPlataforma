# Exercício 60 — Pegadinha #8 (Caça-Bug) — `slice` (Imutável) vs `splice` (Mutável)

## 🎯 Objetivo
Corrigir efeitos colaterais destrutivos diferenciando `slice(inicio, fimExclusivo)` (cópia imutável) de `splice(inicio, qtdRemover, ...novos)` (edição mutável).

## 📖 Conceito (Aprenda antes de codar)
Apenas uma letra separa `slice` de `splice`, mas seus comportamentos e parâmetros são completamente diferentes — o que gera bugs silenciosos em paginações, rankings e carrinhos de compras!

- `array.slice(inicio, fimExclusivo)`: é **100% imutável**. Recorta uma cópia rasa do índice `inicio` até `fimExclusivo - 1` sem tocar no array original. Ex.: `["A", "B", "C", "D"].slice(1, 3)` devolve `["B", "C"]`.
- `array.splice(inicio, quantidadeRemover, ...itensInseridos)`: é **mutável (destrutivo)**. Arranca `quantidadeRemover` itens diretamente do array original a partir de `inicio` (podendo inserir substitutos no lugar) e devolve os itens arrancados!

```js
const base = ["P1", "P2", "P3", "P4"];
const vitrine = base.slice(0, 2); // ["P1", "P2"] -> base continua com 4 itens!

const copia = [...base];
copia.splice(1, 1, "P2-PRO"); // substitui índice 1 só na cópia
```

## 📝 O que fazer
1. Analise o código bugado: o autor usou `ranking.splice(0, 3)` achando que estava apenas lendo o Top 3, o que destruiu o array `ranking` e quebrou a segunda consulta!
2. Corrija `top3` usando `ranking.slice(0, 3)` e `intermediarios` (posições de índice `1`, `2` e `3`: Monitor, Teclado e Mouse) usando `ranking.slice(1, 4)`.
3. Para atualizar o item de índice `2` (`"Teclado"` -> `"Teclado Mecanico"`) sem alterar `ranking`, crie antes `const catalogoEditado = [...ranking]` e aplique `.splice(2, 1, "Teclado Mecanico")` apenas na cópia.
4. Mantenha os 4 `console.log` finais conferindo que `ranking` permanece intacto com 5 itens.

## 💡 Dica
Fique atento ao **segundo argumento**: em `slice(1, 4)`, o `4` é o **índice final exclusivo** (pega índices 1, 2 e 3). Já em `splice(1, 4)`, o `4` seria a **quantidade de elementos removidos**! No ES2023+, também existe `array.toSpliced(...)` como versão imutável nativa do `splice`.

## ✅ Resultado esperado
```text
Top 3: Notebook, Monitor, Teclado
Intermediarios: Monitor, Teclado, Mouse
Catalogo editado: Notebook, Monitor, Teclado Mecanico, Mouse, Headset
Original intacto (5): Notebook, Monitor, Teclado, Mouse, Headset
```
