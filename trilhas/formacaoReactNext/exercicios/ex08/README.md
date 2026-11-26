# Exercício 08 — Pegadinha #4 (Caça-Bug) — *Stale Closure* no `setCount(count + 1)` vs Atualizador Funcional (`prev => prev + 1`)

## 🎯 Objetivo
Dominar o conceito de **Estado como Fotografia (*State as a Snapshot*)** e eliminar bugs de *Stale Closure* em atualizações em lote (*batching*) e callbacks assíncronos usando a forma funcional `setState(prev => ...)`.

## 📖 Conceito (Aprenda antes de codar)
No React, chamar `setCount(count + 1)` **não altera a variável `count` imediatamente** na execução atual! A constante `count` daquele render é uma fotografia congelada (*snapshot*).

Se um botão de compra rápida faz:
```tsx
// ❌ ERRADO: Em um render onde count === 1, as 3 linhas leem count === 1!
function handleBuyPackOfThreeBuggy() {
  setCount(count + 1); // agenda: substituir por 1 + 1 = 2
  setCount(count + 1); // agenda: substituir por 1 + 1 = 2
  setCount(count + 1); // agenda: substituir por 1 + 1 = 2 -> Resultado final: 2 (perdeu 2 itens!)
}

// ✅ CORRETO: Atualizador funcional enfileira funções que recebem o valor mais recente da fila!
function handleBuyPackOfThreeSafe() {
  setCount((prev) => prev + 1); // 1 -> 2
  setCount((prev) => prev + 1); // 2 -> 3
  setCount((prev) => prev + 1); // 3 -> 4 -> Resultado final: 4!
}
```

O mesmo bug ataca `setTimeout` e Promises: se você clica em **"Bônus Assíncrono (1s)"** e continua clicando em **"+1"** enquanto espera, um `setCount(snapshotCount + 10)` dentro do `setTimeout` sobrescreverá todos os cliques feitos durante aquele 1 segundo!

## 📝 O que fazer
1. Reproduza os dois bugs no preview: clique em **"+3 Lote Rápido"** (veja subir só `+1` em vez de `+3`) e depois clique em **"+10 Bônus em 1s"** seguido de vários cliques em **"+1 Unidade"** (veja seus cliques sumirem quando o timer dispara!).
2. No `script.js`, corrija `handleTriplePack()` (`// TODO 1`) usando `enqueueSetUnits((prev) => prev + 1)` nas três chamadas.
3. Corrija `handleDelayedBonus()` (`// TODO 2`) usando o atualizador funcional `enqueueSetUnits((prev) => prev + 10)` dentro do `setTimeout` para nunca ler a closure obsoleta `snapshotUnits`.

## 💡 Dica
Regra prática da documentação oficial do React e Vercel Best Practices (`rerender-functional-setstate`): **sempre que o próximo estado depender do estado anterior**, use `setState(prev => ...)`. Além de eliminar *stale closures*, callbacks envoltos em `useCallback` não precisam listar o estado no array de dependências!

## ✅ Resultado esperado
Clicar em **"+3 Lote Rápido"** somará exatamente `+3` unidades na fila de *batching*, e clicar em **"+10 Bônus em 1s"** somará `+10` sobre o valor mais recente mesmo que você clique várias vezes em **"+1 Unidade"** enquanto o timer está pendente.
