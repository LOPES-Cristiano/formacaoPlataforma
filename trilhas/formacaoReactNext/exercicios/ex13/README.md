# Exercício 13 — Busca Assíncrona Completa — Estados *Idle*, *Loading Skeleton*, *Error Retry* e *Empty*

## 🎯 Objetivo
Modelar buscas de dados assíncronas como uma **máquina de estados finitos discriminada** (*Discriminated Union* em TypeScript), garantindo tratamento visual impecável para os 4 estados reais de qualquer tela: *Idle*, *Loading Skeleton*, *Error com Retry* e *Empty State*.

## 📖 Conceito (Aprenda antes de codar)
Telas amadoras tratam apenas o "caminho feliz" (`data.map(...)`) e deixam a tela branca durante o carregamento ou quebram silenciosamente quando a API retorna `503` ou `[]`.

Em TypeScript + React moderno, evitamos booleanos soltos contraditórios (`isLoading: true` e `isError: true` ao mesmo tempo!) usando uma **União Discriminada por `status`**:

```tsx
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; items: T[] };

export function PackageExplorer() {
  const [state, setState] = useState<AsyncState<NpmPkg>>({ status: "idle" });

  if (state.status === "idle") return <p>Digite o nome de um pacote para pesquisar.</p>;
  if (state.status === "loading") return <SkeletonList rows={3} />;
  if (state.status === "error") {
    return <ErrorState message={state.message} onRetry={runSearch} />;
  }
  if (state.items.length === 0) return <EmptyState />;

  return <ul>{state.items.map((pkg) => <li key={pkg.name}>{pkg.name}</li>)}</ul>;
}
```

## 📝 O que fazer
1. No `script.js`, localize `executeSearch(query)` (`// TODO 1`) e faça a transição imediata para `{ status: "loading" }` antes do `await simulatedFetchApi(query, networkMode)`.
2. Dentro do bloco `try / catch` (`// TODO 2`), transicione para `{ status: "success", items }` em caso de resposta ou `{ status: "error", message: err.message }` caso ocorra exceção.
3. Em `renderStateView()` (`// TODO 3`), diferencie dentro de `status === "success"` o caso `items.length === 0` (renderizando o estado vazio orientativo) e conecte o botão **"Tentar Novamente"** no estado de erro para rechamar `executeSearch(lastQuery)`!

## 💡 Dica
Prefira **Skeletons com altura reservada** em vez de *spinners* pequenos que colapsam o container! Reservar a geometria aproximada dos cards evita *Cumulative Layout Shift* (CLS) quando os dados reais chegam.

## ✅ Resultado esperado
Você conseguirá testar todos os 4 estados usando o seletor de rede: tela inicial (*Idle*), *Shimmer Skeleton* durante os 450ms de busca, lista de pacotes encontrados, tela amigável de *Empty State* quando nada combina com a busca e banner de *Error* com botão funcional de **Tentar Novamente**.
