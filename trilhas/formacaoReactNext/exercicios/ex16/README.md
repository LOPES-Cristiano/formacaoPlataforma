# Exercício 16 — Eliminando *Prop Drilling* com Padrão Context / Provider (Tema e Sessão)

## 🎯 Objetivo
Eliminar o repasse manual de `props` por múltiplos níveis intermediários (*Prop Drilling*) implementando o padrão `createContext` + `Provider` + Custom Hook de consumo com guarda defensiva.

## 📖 Conceito (Aprenda antes de codar)
Quando dados globais da árvore (como **usuário autenticado**, **permissão RBAC** ou **tema visual**) precisam chegar até um botão no 5º nível de profundidade, passar `theme` e `user` por `<Layout>` → `<Main>` → `<Toolbar>` → `<UserMenu>` polui componentes intermediários que nem usam esses valores.

A **Context API** do React cria um "túnel de teletransporte" direto do `Provider` para qualquer componente consumidor abaixo dele:

```tsx
import { createContext, useContext, useState, type ReactNode } from "react";

interface WorkspaceContextValue {
  theme: "midnight" | "ocean" | "emerald";
  role: "admin" | "viewer";
  setTheme: (t: "midnight" | "ocean" | "emerald") => void;
  toggleRole: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"midnight" | "ocean" | "emerald">("midnight");
  const [role, setRole] = useState<"admin" | "viewer">("admin");

  return (
    <WorkspaceContext.Provider
      value={{
        theme,
        role,
        setTheme,
        toggleRole: () => setRole((r) => (r === "admin" ? "viewer" : "admin")),
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

// Custom Hook com guarda defensiva (padrão ouro em TypeScript!)
export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace deve ser usado dentro de <WorkspaceProvider>!");
  }
  return ctx;
}
```

## 📝 O que fazer
1. No `script.js`, localize `useWorkspaceContext()` (`// TODO 1`) e lance um `new Error("useWorkspaceContext deve ser chamado dentro de <WorkspaceProvider>!")` quando `providerMounted` for `false`.
2. Em `dispatchContextPatch(patch)` (`// TODO 2`), atualize o estado do `contextStore` de forma imutável e notifique **apenas os componentes consumidores inscritos** (`subscribers.forEach(...)`), mantendo `intermediateShellRenders` em `1`!
3. Teste o botão **"Simular Componente Órfão (Fora do Provider)"** para confirmar que sua guarda captura o uso incorreto com mensagem clara (`// TODO 3`).

## 💡 Dica
Não coloque estados que mudam a 60fps (como posição de mouse ou digitação de um campo local) em um único `Context` gigante na raiz do app! Todo consumidor daquele Context re-renderiza quando `value` muda. Separe contextos por domínio (`AuthContext`, `ThemeContext`).

## ✅ Resultado esperado
Trocar entre os temas **Midnight**, **Ocean** e **Emerald** ou alternar o papel **Admin / Viewer** atualizará instantaneamente os componentes-folha profundos mantendo os **Componentes Intermediários com 0 re-renders extras** e bloqueando chamadas fora do `Provider`.
