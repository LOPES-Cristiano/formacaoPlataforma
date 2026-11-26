# Exercício 17 — Next.js App Router na Prática — `layout` Persistente, Rotas Aninhadas e `loading`

## 🎯 Objetivo
Compreender a arquitetura de roteamento aninhado por pastas do **Next.js App Router** (`app/dashboard/layout.tsx`, `loading.tsx`, `page.tsx` e `not-found.tsx`), comprovando na prática como o `layout` preserva estado vivo durante a navegação parcial (*Partial Rendering*).

## 📖 Conceito (Aprenda antes de codar)
No modelo tradicional de páginas inteiras, navegar de `/dashboard/overview` para `/dashboard/billing` desmontava toda a barra lateral — perdendo scroll, rascunhos abertos ou players em reprodução.

No **Next.js App Router**, cada pasta define um segmento de URL e arquivos de convenção com papéis claros:
- **`layout.tsx`**: envolve os segmentos filhos (`{children}`) e **NÃO desmonta** ao navegar entre rotas irmãs!
- **`loading.tsx`**: cria automaticamente uma fronteira `<Suspense fallback={<Loading />}>`, exibindo Skeleton instantâneo enquanto a `page.tsx` busca dados no servidor.
- **`not-found.tsx`**: UI dedicada quando o segmento não existe ou chama `notFound()`.

```tsx
// app/dashboard/layout.tsx — Persiste entre /dashboard/overview e /dashboard/billing!
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <PersistentSidebarPlayer />
      <main>{children}</main> {/* Só este slot troca na navegação! */}
    </div>
  );
}
```

## 📝 O que fazer
1. No `script.js`, observe o player/nota rápida dentro da Sidebar do `layout.tsx`: altere o contador ou digite algo na barra lateral e navegue entre as rotas para comprovar que o `layout` nunca remonta!
2. Em `navigate(pathname)` (`// TODO 1`), injete primeiro o componente `createLoadingSkeleton(pathname)` dentro de `#route-outlet` antes de aguardar o carregamento da rota (simulando o `loading.tsx` instantâneo do Suspense).
3. Quando `ROUTES[pathname]` não existir (`// TODO 2`), renderize a convenção `createNotFoundView(pathname)` (`app/dashboard/not-found.tsx`) com botão para voltar a `/dashboard`!

## 💡 Dica
Cuidado para não confundir `layout.tsx` com `template.tsx` no Next.js! Enquanto `layout.tsx` **persiste** a instância entre navegações, `template.tsx` cria uma **nova instância do zero** a cada troca de rota (útil apenas quando você realmente quer resetar animações de entrada ou estados locais).

## ✅ Resultado esperado
Navegar entre **/dashboard**, **/dashboard/analytics** e **/dashboard/billing** exibirá o Skeleton de `loading.tsx` por `320ms` apenas no painel direito, manterá o contador `Layout Mounts: 1` e o texto da Sidebar intactos, e exibirá `not-found.tsx` ao clicar na rota quebrada **/dashboard/relatorio-antigo**.
