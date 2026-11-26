# Exercício 16 — Igualdade Solta (`==`) vs Igualdade Estrita (`===`) e `Object.is`

## 🎯 Objetivo
Compreender por que o operador `==` produz igualdades absurdas por coerção recursiva, padronizar o uso de `===` e conhecer os dois casos especiais resolvidos por `Object.is`.

## 📖 Conceito (Aprenda antes de codar)
O operador de **igualdade solta (`==`)** aplica o algoritmo *Abstract Equality Comparison*: se os tipos forem diferentes, o motor V8 tenta convertê-los repetidamente até coincidirem. Isso gera bizarrices célebres: `0 == ""` é `true` (porque `""` vira `0`), `false == "0"` é `true` (`false` vira `0`, depois `"0"` vira `0`), e até `[] == ![]` é `true`!

Já a **igualdade estrita (`===`, e sua negação `!==`)** segue uma regra cristalina: **se os tipos forem diferentes, retorna `false` na hora, sem nenhuma coerção**. Por isso `===` é obrigatório em praticamente todo guia de estilo e configuração de ESLint do mercado.

Existe algo ainda mais preciso que `===`? Sim: **`Object.is(a, b)`** (algoritmo *SameValue*). Ele funciona exatamente como `===`, exceto nos dois únicos casos em que o padrão IEEE-754 prega peças no `===`:
1. `NaN === NaN` é `false`, mas `Object.is(NaN, NaN)` é `true`.
2. `0 === -0` é `true`, mas `Object.is(0, -0)` é `false` (útil em motores físicos/gráficos onde direção importa!).

```javascript
// Cenário análogo: tabela comparativa de igualdade
console.log(0 == false); // true (coerção perigosa!)
console.log(0 === false); // false (seguro!)
console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(+0, -0)); // false
```

## 📝 O que fazer
1. Imprima a comparação de `0` com `""` usando `==` e `===` no formato `0 == "": true | 0 === "": false`.
2. Imprima a comparação de `false` com `"0"` usando `==` e `===` no formato `false == "0": true | false === "0": false`.
3. Imprima as duas diferenças entre `===` e `Object.is`: uma linha para `NaN` (`NaN === NaN` vs `Object.is(NaN, NaN)`) e outra para zero negativo (`0 === -0` vs `Object.is(0, -0)`).

## 💡 Dica
O React usa justamente `Object.is(estadoAnterior, novoEstado)` dentro do hook `useState` para decidir se precisa re-renderizar a tela — assim, atualizar um estado de `NaN` para `NaN` não causa um loop infinito de renderizações!

## ✅ Resultado esperado
```text
0 == "": true | 0 === "": false
false == "0": true | false === "0": false
NaN === NaN: false | Object.is(NaN, NaN): true
0 === -0: true | Object.is(0, -0): false
```
