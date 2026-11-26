# Exercício 06 — Anatomia do `useState` — Estado Local e Ciclo de Re-renderização

## 🎯 Objetivo
Construir um micro-motor de `useState` com slots indexados na memória para entender de verdade **como o React preserva variáveis entre chamadas de função**, por que Hooks dependem da ordem de execução e como funciona o *bailout* por `Object.is`.

## 📖 Conceito (Aprenda antes de codar)
Componentes funcionais são apenas funções JavaScript: toda vez que o componente re-renderiza, suas variáveis locais começam do zero. Como então `const [minutes, setMinutes] = useState(25)` "lembra" que o valor mudou para `30`?

O React mantém um **array interno de células de memória (*Hook Slots*)** ligado à instância do componente, acompanhado de um cursor numérico (`hookIndex = 0` no início de cada render):

```tsx
import { useState } from "react";

export function FocusSessionWidget() {
  // Slot [0] -> number
  const [minutes, setMinutes] = useState<number>(() => 25); // Lazy init!
  // Slot [1] -> "deep-work" | "review"
  const [mode, setMode] = useState<"deep-work" | "review">("deep-work");
  // Slot [2] -> boolean
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  return (
    <article>
      <h2>Sessão: {minutes} min ({mode})</h2>
      <button onClick={() => setMinutes((m) => m + 5)}>+5 min</button>
      <button onClick={() => setMode("deep-work")}>Mesmo Modo (Bailout!)</button>
      <button onClick={() => setSoundEnabled((s) => !s)}>
        Som: {soundEnabled ? "Ativo" : "Mudo"}
      </button>
    </article>
  );
}
```

É exatamente por causa desse cursor sequencial (`Slot[0]`, `Slot[1]`, `Slot[2]`) que a **Regra de Ouro dos Hooks** proíbe chamar `useState` dentro de `if`, `for` ou funções aninhadas: pular um Hook deslocaria os slots seguintes!

## 📝 O que fazer
1. No `script.js`, dentro de `useState(initialValue)` (`// TODO 1`), suporte **inicialização preguiçosa (*lazy initialization*)**: quando o slot ainda não existir, se `typeof initialValue === "function"`, invoque `initialValue()` uma única vez; senão salve `initialValue`.
2. Dentro de `setState(nextOrUpdater)` (`// TODO 2`), implemente o **bailout com `Object.is(prevValue, nextValue)`**: se o novo valor for idêntico ao atual, retorne imediatamente **sem** disparar `scheduleRender()`.
3. Na função `scheduleRender()` (`// TODO 3`), zere `hookCursor = 0` antes de invocar `FocusWidgetComponent()` para alinhar os slots a cada novo ciclo de renderização!

## 💡 Dica
Quando o valor inicial do `useState` exige cálculo custoso (ex.: `JSON.parse(localStorage.getItem("draft"))`), passe uma **função** `useState(() => lerRascunho())` em vez de `useState(lerRascunho())`. Sem a arrow function, o cálculo roda em **todo** render mesmo sendo descartado após a montagem!

## ✅ Resultado esperado
Os botões **+5 min**, **-5 min**, **Alternar Modo** e **Alternar Som** atualizarão os Slots `[0]`, `[1]` e `[2]` na tabela **Fiber Hook Slots**, enquanto clicar em **"Definir Mesmo Valor (Testar Bailout)"** manterá o contador de **Re-renders** intacto graças ao `Object.is`.
