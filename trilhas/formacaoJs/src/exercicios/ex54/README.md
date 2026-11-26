# Exercício 54 — Pegadinha #7 (Caça-Bug) — `for...of` (Valores) vs `for...in` (Chaves) em Arrays

## 🎯 Objetivo
Identificar e corrigir o bug clássico de usar `for...in` em arrays, substituindo-o por `for...of` e `array.entries()` para obter valores numéricos reais sem capturar propriedades extras.

## 📖 Conceito (Aprenda antes de codar)
Uma das armadilhas mais traiçoeiras do JavaScript para quem vem de outras linguagens é confundir `for...in` com `for...of`. O laço `for (const x in array)` foi projetado para inspecionar **chaves enumeráveis de objetos** em formato `string` (`"0"`, `"1"`, `"2"`) — e ainda captura qualquer propriedade extra pendurada no array ou em seu protótipo!

Quando você faz `soma += x` usando `for...in`, o `0` inicial sofre concatenação com as strings dos índices (`"0012..."`) em vez de somar os números! Para percorrer os **elementos** de qualquer iterável (Array, String, Set, Map), use sempre `for (const valor of array)`. Se precisar de índice + valor juntos, combine desestruturação com `array.entries()`.

```js
const notas = [8, 9];
notas.turma = "A";

for (const k in notas) console.log(k); // "0", "1", "turma" (chaves string!)
for (const v of notas) console.log(v); // 8, 9 (apenas os valores do array!)
```

## 📝 O que fazer
1. Execute mentalmente (ou com `node`) o código inicial e observe os dois bugs causados pelo `for...in`: ele imprime índices `0..2` + a propriedade `moeda`, e transforma `soma` na string `"0012moeda"`!
2. Substitua o primeiro laço para usar `for (const [indice, valor] of fretes.entries())`, imprimindo apenas os itens reais do array no formato `Entrega #X: R$ Y` (onde `X` é `indice + 1`).
3. Substitua o segundo laço (ou aproveite o laço com `for...of`) para somar os **valores** reais de `fretes` e imprimir `Total (BRL): R$ 80` usando `fretes.moeda`.

## 💡 Dica
Regra de bolso definitiva em JavaScript moderno: **`for...of` = valores de iteráveis** (Arrays, Strings, Sets, Maps); **`Object.keys/entries` = propriedades próprias de objetos**. Evite `for...in` em arrays em 100% dos casos!

## ✅ Resultado esperado
```text
Entrega #1: R$ 15
Entrega #2: R$ 25
Entrega #3: R$ 40
Total (BRL): R$ 80
```
