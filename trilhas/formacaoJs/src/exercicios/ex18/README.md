# Exercício 18 — Pegadinha #3 (Caça-Bug) — O Mistério de `NaN !== NaN` (`isNaN` vs `Number.isNaN`)

## 🎯 Objetivo
Corrigir validações quebradas de `NaN` compreendendo por que `NaN !== NaN` e a diferença crucial entre a função global legada `isNaN()` e o método moderno `Number.isNaN()`.

## 📖 Conceito (Aprenda antes de codar)
`NaN` (*Not-a-Number*) é o valor especial retornado quando uma operação matemática falha (como `0 / 0` ou `Number("R$ 50")`). Ironicamente, `typeof NaN` é `"number"` porque ele faz parte da especificação numérica IEEE-754!

A primeira pegadinha é que **`NaN` é o único valor de todo o JavaScript que não é igual nem a si mesmo**: `NaN === NaN` é sempre `false` e `NaN !== NaN` é sempre `true`! Logo, escrever `if (preco === NaN)` cria um código morto (*dead code*) que jamais será executado, deixando valores corrompidos vazarem para o banco de dados como `"R$ NaN"`.

A segunda pegadinha está na tentativa de consertar usando a função global antiga `isNaN(x)` dos anos 90: ela **força coerção `Number(x)` antes de testar**! Assim, `isNaN("PROMO10")` converte `"PROMO10"` em `NaN` e responde `true`, mesmo `"PROMO10"` sendo uma `string` perfeitamente legítima, não o valor `NaN`. A solução definitiva do ES6 é **`Number.isNaN(x)`**, que não faz coerção alguma: só retorna `true` se `x` já for do tipo `number` e seu valor for `NaN`.

```javascript
// Cenário análogo: diferenciando isNaN global vs Number.isNaN
const idadeInvalida = Number("vinte"); // NaN
const nomeUsuario = "Carlos";

console.log(idadeInvalida === NaN); // false (armadilha!)
console.log(isNaN(nomeUsuario)); // true (falso positivo por coerção!)
console.log(Number.isNaN(idadeInvalida)); // true (preciso!)
console.log(Number.isNaN(nomeUsuario)); // false (preciso!)
```

## 📝 O que fazer
1. Observe os dois bugs em `exercicio18.js`: `precoConvertido === NaN` deixa passar um preço corrompido, e `isNaN(cupomTexto)` afirma erroneamente que uma string comum é literalmente o valor `NaN`.
2. Substitua `precoConvertido === NaN` por `Number.isNaN(precoConvertido)`.
3. Substitua `isNaN(cupomTexto)` por `Number.isNaN(cupomTexto)` e verifique se a saída bate com o resultado esperado.

## 💡 Dica
Regra prática: esqueça a função global `isNaN()` — use sempre `Number.isNaN(valor)`. E se você quiser validar se um número não é nem `NaN`, nem `Infinity`, nem `-Infinity` (como `10 / 0`), use o irmão ainda mais completo `Number.isFinite(valor)`!

## ✅ Resultado esperado
```text
Status do preço: Valor inválido detectado!
cupomTexto é literalmente o valor NaN? false
```
