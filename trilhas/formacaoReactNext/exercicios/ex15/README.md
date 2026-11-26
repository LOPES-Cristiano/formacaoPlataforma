# Exercício 15 — Extraindo Lógica Reutilizável (`useDebounce` e `useLocalStorage`)

## 🎯 Objetivo
Encapsular efeitos repetitivos de temporização e armazenamento persistente em **Custom Hooks reutilizáveis** (`useDebounce` e `useLocalStorage`), mantendo os componentes visuais enxutos e declarativos.

## 📖 Conceito (Aprenda antes de codar)
Em React, sempre que dois ou mais componentes precisam combinar `useState` + `useEffect` para resolver o mesmo problema transversal (como esperar o usuário parar de digitar antes de chamar a API ou sincronizar preferências no `localStorage`), extraímos uma função prefixada com `use`:

```tsx
import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delayMs = 350): T {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timer); // Cancela se digitar antes do prazo!
  }, [value, delayMs]);

  return debounced;
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [stored, setStored] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw !== null ? (JSON.parse(raw) as T) : initialValue;
    } catch {
      return initialValue; // Seguro em modo anônimo / cota cheia / SSR!
    }
  });

  const setValue = (next: T) => {
    setStored(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Falha graciosa se storage estiver bloqueado
    }
  };

  return [stored, setValue] as const;
}
```

## 📝 O que fazer
1. No `script.js`, localize `createUseDebounce(delayMs, onCommit)` (`// TODO 1`) e implemente o cancelamento do timer anterior com `clearTimeout(timerId)` antes de agendar o novo `setTimeout`, reduzindo dezenas de teclas digitadas a uma única busca!
2. Em `createUseLocalStorage(storageKey, fallbackValue)` (`// TODO 2`), envolva `localStorage.getItem` + `JSON.parse` e `localStorage.setItem` + `JSON.stringify` em blocos `try / catch` seguros (essencial em iframes sandboxed ou abas privadas!).
3. Conecte o rascunho de notas `#note-editor` para persistir via `draftStorage.setValue(texto)` após o debounce (`// TODO 3`)!

## 💡 Dica
Custom Hooks **não compartilham estado entre si**! Se `ComponenteA` e `ComponenteB` chamam `useDebounce()`, cada componente ganha seus próprios slots isolados de `useState` e `useEffect`. O que é compartilhado é a **lógica**, nunca a instância de estado!

## ✅ Resultado esperado
Digitar uma frase de 20 caracteres no editor ou na busca incrementará **Teclas Pressionadas** em `20`, mas acionará **Commits Debounced (API / Auto-Save)** apenas **1 vez** (350ms após parar de digitar), persistindo automaticamente o rascunho!
