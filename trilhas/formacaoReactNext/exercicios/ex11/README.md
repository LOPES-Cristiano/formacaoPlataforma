# Exercício 11 — Sincronizando Efeitos (`useEffect`) e o Papel do Array de Dependências

## 🎯 Objetivo
Dominar o modelo mental moderno de `useEffect` como **sincronizador com sistemas externos** (WebSockets, `document.title`, APIs do navegador) e controlar exatamente quando o efeito re-executa através do array de dependências `deps`.

## 📖 Conceito (Aprenda antes de codar)
`useEffect` **não** serve para transformar dados de renderização (isso é estado derivado!). Ele serve para sincronizar seu componente React com algo **fora do React**, como uma conexão de WebSocket de uma sala de chat/telemetria.

O segundo argumento (`deps`) governa o ciclo de sincronização comparando cada item com `Object.is`:
- **Sem array** `useEffect(fn)`: roda após **toda** renderização (perigoso: abrir/fechar uma sidebar reconectaria o socket!).
- **Array vazio** `useEffect(fn, [])`: roda **apenas na montagem** (se `roomId` mudar, você continua preso na sala antiga!).
- **Com dependências** `useEffect(fn, [roomId])`: re-sincroniza (rodando o *cleanup* anterior e abrindo nova conexão) **somente quando `roomId` mudar**!

```tsx
import { useEffect, useState } from "react";

export function TelemetryRoom({ serverUrl }: { serverUrl: string }) {
  const [roomId, setRoomId] = useState<"payments" | "auth" | "checkout">("payments");
  const [compactHud, setCompactHud] = useState(false); // Não afeta o socket!

  useEffect(() => {
    const socket = connectToTelemetry(serverUrl, roomId);
    return () => {
      socket.disconnect(); // Roda antes de trocar de sala ou desmontar!
    };
  }, [serverUrl, roomId]); // compactHud NÃO entra aqui -> zero reconexão inútil!

  return <section>...</section>;
}
```

## 📝 O que fazer
1. No `script.js`, localize `haveDepsChanged(prevDeps, nextDeps)` (`// TODO 1`) e retorne `false` quando os dois arrays tiverem o mesmo tamanho e todos os elementos forem iguais via `Object.is(dep, prevDeps[i])`.
2. Em `mountTelemetryEffects()` (`// TODO 2`), passe `[state.roomId]` como segundo argumento do `useEffect` (hoje está sem array de dependências, causando reconexão desnecessária ao alternar o painel lateral!).
3. Ainda dentro do efeito (`// TODO 3`), retorne uma função de *cleanup* `() => logEvent("🔌 Desconectado da sala #" + currentRoom)` para encerrar a sessão anterior antes de entrar na próxima sala.

## 💡 Dica
Regra de ouro das *Vercel React Best Practices* (`rerender-dependencies`): prefira sempre valores **primitivos** (`string`, `number`, `boolean`) no array de dependências em vez de objetos literais recriados a cada render (`options = { roomId }`), pois `Object.is({}, {})` é sempre `false` e causa loop infinito!

## ✅ Resultado esperado
Trocar entre as salas **#payments**, **#auth** e **#checkout** executará o *cleanup* da sala anterior e conectará na nova sala, enquanto clicar em **"Alternar Modo Compacto (Re-render Visual)"** re-renderizará a interface **sem disparar nenhuma reconexão de WebSocket**!
