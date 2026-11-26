# Exercício 17 — Valores *Truthy* vs *Falsy* (Por Que `[]` e `{}` São *Truthy*!)

## 🎯 Objetivo
Dominar a lista completa dos 8 valores *Falsy* do JavaScript e escrever checagens corretas para arrays vazios `[]` e objetos vazios `{}`.

## 📖 Conceito (Aprenda antes de codar)
Sempre que você coloca um valor não booleano dentro de `if (valor)`, `Boolean(valor)` ou `!valor`, o motor JS consulta internamente a tabela **ToBoolean**. A beleza dessa tabela é que você não precisa decorar o que é verdadeiro — basta decorar os **únicos 8 valores *Falsy* da linguagem**:
1. `false`
2. `0`
3. `-0`
4. `0n` (`BigInt` zero)
5. `""` (string vazia)
6. `null`
7. `undefined`
8. `NaN`

**Absolutamente tudo o que não está nessa lista de 8 itens é *Truthy*!** E aqui mora a armadilha número 1 para quem vem de Python: em JavaScript, **um array vazio `[]` e um objeto vazio `{}` são *Truthy* (`true`)** porque ambos são referências válidas de objetos alocados no *heap*! Da mesma forma, a string `"false"` e a string `"0"` têm comprimento maior que zero, portanto também são *Truthy*!

```javascript
// Cenário análogo: checando se há notificações pendentes
const notificacoes = [];

// ERRADO: if (notificacoes) dará SEMPRE true mesmo com array vazio!
console.log("Boolean([]):", Boolean(notificacoes)); // true

// CERTO: inspecione o tamanho real (.length)
console.log("Tem notificações?", notificacoes.length > 0); // false
```

## 📝 O que fazer
1. Exiba em uma linha os valores de `Boolean("")`, `Boolean("false")` e `Boolean(0n)` conforme o formato esperado.
2. Dadas `const carrinho = [];` e `const filtros = {};`, exiba em uma segunda linha `Boolean(carrinho)` e `Boolean(filtros)` provando que ambos são *Truthy*.
3. Crie `const temItensNoCarrinho = carrinho.length > 0;` e `const temFiltrosAtivos = Object.keys(filtros).length > 0;`, imprimindo os dois resultados corretos nas linhas finais.

## 💡 Dica
Atalho comum no mercado: o operador de dupla negação `!!valor` faz exatamente a mesma conversão de `Boolean(valor)` (o primeiro `!` inverte para booleano e o segundo `!` desfaz a inversão). Mas em código para iniciantes e equipes, `Boolean(valor)` costuma ser muito mais legível!

## ✅ Resultado esperado
```text
Boolean(""): false | Boolean("false"): true | Boolean(0n): false
Boolean([]): true | Boolean({}): true
Carrinho tem itens? false
Existem filtros ativos? false
```
