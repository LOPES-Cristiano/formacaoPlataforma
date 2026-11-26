# Exercício 78 — Ordem do Event Loop — Síncrono vs Microtasks (`Promise`) vs Timers

## 🎯 Objetivo
Prever e comprovar na prática a prioridade exata de execução entre a Call Stack síncrona, a fila de Microtasks (`Promise.then` / `queueMicrotask`) e a fila de Timers (`setTimeout`).

## 📖 Conceito (Aprenda antes de codar)
Mesmo operando com uma única *thread* principal para seu código JS, o Node.js lida com milhares de operações concorrentes graças ao **Event Loop**. Entender a prioridade de suas filas evita bugs clássicos de estado desatualizado:

1. **Código Síncrono (*Call Stack*)**: roda imediatamente do início ao fim do script atual. Nenhum callback assíncrono interrompe código síncrono no meio!
2. **Fila de Microtasks (`Promise.then`, `queueMicrotask`)**: assim que a Call Stack esvazia, o motor drena **todas** as microtasks pendentes (inclusive novas microtasks agendadas dentro de outra microtask!) **antes** de avançar para timers.
3. **Fila de Timers / Macrotasks (`setTimeout(..., 0)`)**: só ganha vez quando tanto a Call Stack quanto a fila inteira de Microtasks já estão vazias!

```js
setTimeout(() => console.log("3. Timer 0ms"), 0);
Promise.resolve().then(() => console.log("2. Microtask"));
console.log("1. Sincrono");
// Saída garantida: 1. Sincrono -> 2. Microtask -> 3. Timer 0ms
```

## 📝 O que fazer
1. Agende primeiro um `setTimeout(..., 0)` que imprima `5. [Macrotask] setTimeout 0ms`.
2. Em seguida, agende `Promise.resolve().then(...)` que imprima `3. [Microtask] Promise.then` e, dentro desse mesmo `.then`, agende um `queueMicrotask(...)` imprimindo `4. [Microtask] queueMicrotask interna`.
3. No fluxo principal síncrono, imprima `1. [Sync] Inicio do script` no começo e `2. [Sync] Fim do script` no final do arquivo.
4. Execute com `node` e confirme como todas as linhas síncronas rodam primeiro, depois todas as microtasks, e por último o `setTimeout` de `0ms`!

## 💡 Dica
`setTimeout(fn, 0)` **não** significa "execute agora em 0 milissegundos": significa "enfileire `fn` na fase de Timers para rodar assim que a Call Stack e todas as Microtasks atuais terminarem"! Cuidado também para nunca criar um loop infinito de `queueMicrotask`, pois isso bloquearia os Timers e o I/O para sempre.

## ✅ Resultado esperado
```text
1. [Sync] Inicio do script
2. [Sync] Fim do script
3. [Microtask] Promise.then
4. [Microtask] queueMicrotask interna
5. [Macrotask] setTimeout 0ms
```
