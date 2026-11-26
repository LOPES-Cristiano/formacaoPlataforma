# Exercício 14 — Referências sem Re-render (`useRef`) e Memoização de Filtros Pesados (`useMemo`)

## 🎯 Objetivo
Diferenciar `useRef` (referências imperativas ao DOM e valores mutáveis que **não disparam re-render**) de `useMemo` (cache declarativo de cálculos custosos que **pula recomputação** quando estados visuais não relacionados mudam).

## 📖 Conceito (Aprenda antes de codar)
Em telas densas (como exploradores de logs com milhares de linhas), misturar estados visuais leves (ex.: alternar tema/densidade compacta) com transformações pesadas de dados faz cada clique reprocessar milhares de registros sem necessidade.

Usamos dois Hooks complementares:
1. **`useRef`**: guarda `{ current: valor }` persistente entre renders. Alterar `ref.current` **não** re-renderiza o componente! Ideal para focar elementos DOM (`inputRef.current?.focus()`), guardar IDs de timers ou métricas internas.
2. **`useMemo`**: memoriza o resultado de `factory()` e só recalcula quando `[logs, query, minLevel]` mudam!

```tsx
import { useMemo, useRef, useState } from "react";

export function LogInspector({ logs }: { logs: LogEntry[] }) {
  const [query, setQuery] = useState("");
  const [compactRows, setCompactRows] = useState(false); // Não afeta o filtro!
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Só re-filtra os 2.400 logs se 'logs' ou 'query' mudarem!
  const filteredLogs = useMemo(() => {
    return logs.filter((entry) =>
      entry.message.toLowerCase().includes(query.toLowerCase())
    );
  }, [logs, query]);

  return (
    <section>
      <button onClick={() => searchInputRef.current?.focus()}>Atalho "/" Focar</button>
      <button onClick={() => setCompactRows((c) => !c)}>Alternar Densidade</button>
      <input ref={searchInputRef} value={query} onChange={(e) => setQuery(e.target.value)} />
      <LogList items={filteredLogs} compact={compactRows} />
    </section>
  );
}
```

## 📝 O que fazer
1. No `script.js`, clique em **"Alternar Densidade Compacta"** e veja no painel de performance que o filtro de 2.400 logs está recomputando sem necessidade (`Cache MISS`) porque `useMemoFilter` ainda não verifica as dependências!
2. Em `useMemoFilter(factory, nextDeps)` (`// TODO 1`), retorne `memoCache.value` (incrementando `cacheHits`) quando `memoCache.deps` existir e todos os itens forem idênticos via `Object.is`.
3. No botão de atalho `#btn-focus-search` (`// TODO 2`), use `searchInputRef.current?.focus()` e incremente `shortcutClicksRef.current += 1` **sem** disparar novo render do filtro!

## 💡 Dica
Não saia envolvendo somas triviais (`a + b`) em `useMemo`! O próprio `useMemo` aloca array de dependências e compara itens a cada render. Reserve `useMemo` para listas grandes (`> 500` itens), ordenações/agrupamentos custosos ou quando a referência do objeto é dependência de outro Hook/componente memoizado (`React.memo`).

## ✅ Resultado esperado
Digitar na busca ou mudar a severidade recalculará os 2.400 logs (`Computações Reais +1`), mas clicar repetidamente em **"Alternar Densidade Compacta"** reutilizará o array em cache instantaneamente (`Cache Hits +1`), e **"Focar Input via useRef"** focará a caixa de busca sem recomputar nada!
