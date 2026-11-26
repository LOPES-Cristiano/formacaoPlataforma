# Exercício 35 — Parâmetros *Rest* (`...args`) e Funções de Ordem Superior (Callbacks)

## 🎯 Objetivo
Capturar listas variáveis de argumentos com parâmetros *Rest* (`...valores`) e passar funções como argumentos (*callbacks*) para Funções de Ordem Superior.

## 📖 Conceito (Aprenda antes de codar)
Como criar uma função como `console.log(a, b, c, ...)` ou `Math.max(10, 50, 30)` que aceita **quantos argumentos quem chamar quiser enviar**? No JS moderno, usamos **Parâmetros *Rest* (`...nomes`)** como o último parâmetro da assinatura: o motor V8 empacota todos os argumentos excedentes em um **`Array` real e genuíno**!

Outro superpoder do JavaScript é tratar funções como **cidadãs de primeira classe (*First-Class Citizens*)**. Uma função que recebe outra função como parâmetro (ou retorna uma função) é chamada de **Função de Ordem Superior (*Higher-Order Function*)**, e a função entregue como argumento é o famoso **Callback**.

Por que isso muda seu jeito de projetar software? Em vez de entupir `liquidarPagamento` com dezenas de `if / else` para cada operadora, você recebe uma função `calcularTaxa` por parâmetro e delega o cálculo a ela (*Padrão Strategy* funcional)!

```javascript
// Cenário análogo: formatador genérico recebendo estratégia por callback
function exibirMensagem(texto, transformador) {
  return transformador(texto);
}
console.log(exibirMensagem("alerta", (t) => `[${t.toUpperCase()}]`)); // "[ALERTA]"
```

## 📝 O que fazer
1. Implemente `function somarLoteCentavos(...valores)` que percorre o array `valores` (com `for (const v of valores)`) acumulando a soma total (retornando `0` se chamada sem argumentos).
2. Implemente a função de ordem superior `function liquidarTransacao(valorBrutoCentavos, calcularTaxaCallback)` que calcula `const taxa = calcularTaxaCallback(valorBrutoCentavos);` e retorna `valorBrutoCentavos - taxa`.
3. Teste `somarLoteCentavos(1500, 2500, 1000)` e `somarLoteCentavos()`, e depois chame `liquidarTransacao(50000, ...)` duas vezes: uma com callback Pix (`() => 0`) e outra com callback Cartão (`(v) => Math.round(v * 0.04)`), imprimindo as 4 linhas.

## 💡 Dica
O parâmetro *Rest* `...valores` deve ser **sempre o último** da lista de parâmetros (`function log(nivel, ...mensagens)`). Colocar qualquer parâmetro depois dele gera `SyntaxError: Rest parameter must be last formal parameter`.

## ✅ Resultado esperado
```text
Soma do lote (3 itens): R$ 50.00
Soma de lote vazio: R$ 0.00
Liquidação via PIX: R$ 500.00
Liquidação via Cartão (taxa 4%): R$ 480.00
```
