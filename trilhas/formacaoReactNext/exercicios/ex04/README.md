# Exercício 04 — Pegadinha #1 (Caça-Bug) — Renderização Condicional e o Bug do `0 && <Badge />` na Tela

## 🎯 Objetivo
Identificar e eliminar um dos bugs mais clássicos do React em produção: o operador lógico `&&` vazando o número `0` ou `NaN` como texto literal no DOM quando a condição numérica é *falsy*.

## 📖 Conceito (Aprenda antes de codar)
Em JavaScript, `a && b` **não** retorna `true` ou `false` — ele retorna o **primeiro valor falsy encontrado** (curto-circuito) ou o último operando:
- `5 && <Badge />` avalia para `<Badge />`
- `false && <Badge />` avalia para `false` (que o React ignora e não renderiza nada)
- **`0 && <Badge />` avalia para `0`** — e para o React, `0` é um número renderizável igual a `42`! Resultado: um **"0" fantasma** aparece grudado no seu layout!

```tsx
// ❌ ERRADO: Quando unreadCount === 0, renderiza literalmente "0" dentro do <header>!
function NavbarBuggy({ unreadCount }: { unreadCount: number }) {
  return (
    <header>
      <span>Caixa de Entrada</span>
      {unreadCount && <span className="badge">{unreadCount}</span>}
    </header>
  );
}

// ✅ CORRETO: Use ternário explícito (? : null) ou comparação booleana (> 0)
function NavbarSafe({ unreadCount }: { unreadCount: number }) {
  return (
    <header>
      <span>Caixa de Entrada</span>
      {unreadCount > 0 ? <span className="badge">{unreadCount}</span> : null}
    </header>
  );
}
```

No preview ao lado, a caixa de entrada já está com `unreadCount = 0` e `cashbackPoints = 0`, exibindo zeros fantasmas na barra superior!

## 📝 O que fazer
1. No `script.js`, localize `renderUnreadSlot(unreadCount)` (`// TODO 1`) e troque `unreadCount && createPill(...)` por um operador ternário explícito: `unreadCount > 0 ? createPill(unreadCount + " novas", "unread") : null`.
2. Em `renderCashbackSlot(points)` (`// TODO 2`), corrija o curto-circuito `points && ...` para renderizar apenas quando `points > 0`, retornando `null` caso contrário.
3. Em `renderSlaSlot(avgResponseMinutes)` (`// TODO 3`), proteja contra `NaN` (quando `ticketsResolved === 0` gera `0 / 0`): use `Number.isFinite(avgResponseMinutes) && avgResponseMinutes > 0 ? ... : null`.

## 💡 Dica
No ESLint de projetos React + TypeScript, a regra `@typescript-eslint/strict-boolean-expressions` ou `react/jsx-no-leaked-render` captura automaticamente qualquer `{count && <Component />}` em code review antes de subir para produção!

## ✅ Resultado esperado
Ao clicar no cenário **"Caixa Zerada (0 mensagens / 0 tickets)"**, **nenhum `0` ou `NaN`** deve vazar como nó de texto na barra de navegação, e o inspetor de reconciliação confirmará **0 vazamentos detectados**. Nos cenários com mensagens ativas, as badges continuam aparecendo normalmente.
