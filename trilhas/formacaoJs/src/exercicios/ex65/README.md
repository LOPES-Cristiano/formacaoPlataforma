# Exercício 65 — Pegadinha #9 (Caça-Bug) — `[10, 2, 1].sort()` Lexicográfico vs `(a, b) => a - b` e `.toSorted()`

## 🎯 Objetivo
Corrigir a ordenação alfabética acidental de números e a mutação indevida do `.sort()`, adotando funções comparadoras numéricas e `.toSorted()`.

## 📖 Conceito (Aprenda antes de codar)
Chamar `[10, 2, 1].sort()` sem argumentos é uma das pegadinhas mais famosas da história do JavaScript: por especificação original da linguagem, o `.sort()` converte todos os elementos para **string** e compara caractere a caractere pela tabela UTF-16! Como `"10"` começa com `"1"`, ele vem **antes** de `"2"`, produzindo `[1, 10, 2]`!

Para ordenar números de verdade, passamos uma função comparadora `(a, b) => a - b` (crescente: resultado negativo mantém `a` antes de `b`) ou `(a, b) => b - a` (decrescente). Além disso, o `.sort()` tradicional **muta o array original**! No JavaScript moderno (Node 20+), preferimos `array.toSorted(comparador)`, que devolve uma nova cópia ordenada deixando o original intacto.

```js
const valores = [10, 2, 1];
const cresc = valores.toSorted((a, b) => a - b); // [1, 2, 10]
const decresc = valores.toSorted((a, b) => b - a); // [10, 2, 1]
// valores continua [10, 2, 1]!
```

## 📝 O que fazer
1. Observe os dois bugs no código inicial: `latenciasMs.sort()` ordenou como texto (`10, 100, 2, 25, 3`) **e** sobrescreveu a ordem cronológica de `latenciasMs`!
2. Substitua por `latenciasMs.toSorted((a, b) => a - b)` para `crescente` e `latenciasMs.toSorted((a, b) => b - a)` para `decrescente`, preservando `latenciasMs` intacto.
3. Ordene também o array de objetos `servicos` da menor para a maior latência (`ms`) em `porVelocidade` usando `servicos.toSorted((a, b) => a.ms - b.ms)`.
4. Mantenha os 4 `console.log` finais conferindo a ordem original preservada, crescente, decrescente e o serviço mais rápido.

## 💡 Dica
Para ordenar strings com acentos em português sem erros de caixa alta/baixa, em vez de subtração use `a.localeCompare(b, "pt-BR")`. Já para números (ou propriedades numéricas `a.ms - b.ms`), a subtração direta é rápida e exata!

## ✅ Resultado esperado
```text
Ordem cronologica intacta: 100, 25, 3, 10, 2
Crescente: 2, 3, 10, 25, 100
Decrescente: 100, 25, 10, 3, 2
Mais rapido: CacheRedis (8ms)
```
