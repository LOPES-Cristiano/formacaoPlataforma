# Exercício 08 — Conhecendo `Symbol` — Identificadores Únicos Imutáveis

## 🎯 Objetivo
Conhecer o 7º tipo primitivo do JavaScript (`Symbol`), verificando sua unicidade garantida e usando-o como chave oculta à enumeração comum em objetos.

## 📖 Conceito (Aprenda antes de codar)
Completando os **7 tipos primitivos** do JavaScript (`string`, `number`, `bigint`, `boolean`, `undefined`, `null` e `symbol`), o `Symbol` foi introduzido no ES6 para resolver um problema clássico de arquitetura: **colisão de nomes de propriedades** em objetos compartilhados entre diferentes partes de um sistema ou bibliotecas.

Toda vez que você chama `Symbol("descricao")` (sem `new`!), o motor V8 gera na memória um token único e irrepetível. A string passada entre parênteses serve apenas como um rótulo de depuração acessível via `.description`: mesmo que você crie dois símbolos com a exata mesma descrição, `Symbol("id") === Symbol("id")` será sempre `false`!

Além de nunca colidir com nenhuma chave `string`, propriedades gravadas com chaves `Symbol` (usando colchetes `objeto[meuSimbolo] = valor`) não aparecem em `Object.keys(objeto)`, `for...in` nem `JSON.stringify(objeto)`, funcionando como metadados internos discretos.

```javascript
// Cenário análogo: etiqueta interna de rastreio em uma bagagem
const etiquetaInterna = Symbol("rastreio");
const outraEtiqueta = Symbol("rastreio");

const mala = { passageiro: "Ana", pesoKg: 18 };
mala[etiquetaInterna] = "LOC-7741";

console.log(etiquetaInterna === outraEtiqueta); // false
console.log(mala[etiquetaInterna]); // "LOC-7741"
console.log(Object.keys(mala)); // ["passageiro", "pesoKg"]
```

## 📝 O que fazer
1. Crie duas constantes `tokenA = Symbol("auditoria")` e `tokenB = Symbol("auditoria")`.
2. Crie o objeto `const pedido = { id: 101, valor: 89.9 };` e adicione um metadado usando colchetes: `pedido[tokenA] = "HASH-9981";`.
3. Imprima quatro linhas: a comparação `tokenA === tokenB`, a descrição `tokenA.description`, o valor `pedido[tokenA]` e as chaves públicas com `Object.keys(pedido).join(",")`.

## 💡 Dica
Nunca chame `new Symbol()`! Como `Symbol` é um tipo primitivo moderno (e não um construtor legado dos anos 90), o motor V8 lança imediatamente `TypeError: Symbol is not a constructor`. Além disso, não tente concatenar um `Symbol` direto com `+` em uma string (`"" + tokenA` lança `TypeError`); use `tokenA.description` ou `String(tokenA)`.

## ✅ Resultado esperado
```text
Mesma descrição gera símbolos iguais? false
Descrição do símbolo: auditoria
Metadado interno: HASH-9981
Chaves públicas visíveis: id,valor
```
