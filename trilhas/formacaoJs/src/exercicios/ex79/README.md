# Exercício 79 — Criando e Encadeando `Promise` (`resolve`, `reject`, `.then`, `.catch`)

## 🎯 Objetivo
Construir Promises do zero com `new Promise` e encadear transformações assíncronas e tratamento de rejeições com `.then()`, `.catch()` e `.finally()`.

## 📖 Conceito (Aprenda antes de codar)
Uma **`Promise`** é um objeto que representa a conclusão (ou falha) eventual de uma operação assíncrona. Ela nasce no estado *pending* (pendente) e transita **uma única vez** para *fulfilled* (resolvida com `resolve(valor)`) ou *rejected* (rejeitada com `reject(new Error(...))`).

O grande poder das Promises está no **encadeamento**: cada chamada `.then(fn)` recebe o resultado resolvido da etapa anterior e devolve uma **nova Promise** com o valor retornado por `fn`. Se qualquer etapa da corrente lançar um erro ou retornar uma Promise rejeitada, a execução salta todos os `.then` seguintes até encontrar o `.catch(erro => ...)` mais próximo!

```js
function buscarCotacao(moeda) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (moeda === "USD") resolve(5.2);
      else reject(new Error("Moeda nao suportada"));
    }, 10);
  });
}
```

## 📝 O que fazer
1. Implemente `buscarPedido(id)` retornando `new Promise((resolve, reject) => ...)`: use `setTimeout(..., 10)` para resolver `{ id, cliente: "Carla", subtotal: 200 }` quando `id > 0`, ou rejeitar `new Error("ID de pedido invalido")` caso contrário.
2. Crie a função transformadora `aplicarDescontoVip(pedido)` que retorna `{ ...pedido, totalFinal: pedido.subtotal * 0.85 }`.
3. Encadeie `buscarPedido(101).then(aplicarDescontoVip).then(...)` imprimindo `Pedido #101 (Carla) -> Total: R$ 170.00`.
4. No `.then` seguinte dessa primeira corrente, retorne a segunda corrente `buscarPedido(-5).then(aplicarDescontoVip).catch(...)` imprimindo `Erro capturado: ID de pedido invalido`, e finalize tudo com `.finally(...)` imprimindo `Fluxo de Promises encerrado`.

## 💡 Dica
Dentro de um `.then()`, **sempre retorne (`return`)** o valor ou a próxima Promise! Esquecer o `return` faz o próximo `.then()` da cadeia receber `undefined` (a famosa "Promise flutuante").

## ✅ Resultado esperado
```text
Pedido #101 (Carla) -> Total: R$ 170.00
Erro capturado: ID de pedido invalido
Fluxo de Promises encerrado
```
