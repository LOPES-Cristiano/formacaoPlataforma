# Exercício 20 — *Optimistic UI* — Curtida/Ação Instantânea com Rollback Automático em Caso de Erro

## 🎯 Objetivo
Implementar o padrão **Optimistic UI** (popularizado pelo Hook `useOptimistic` no React 19 / Next.js Server Actions): refletir a intenção do usuário em **0ms** na interface e reverter automaticamente para o *snapshot* anterior caso o servidor falhe.

## 📖 Conceito (Aprenda antes de codar)
Esperar `650ms` de rede apenas para acender um coração de curtida ou mover um item faz seu produto parecer lento. Como 99% dessas mutações dão certo, atualizamos a UI **otimisticamente na hora** guardando uma cópia profunda do estado anterior (`structuredClone`) para *rollback* seguro se a API responder erro:

```tsx
"use client";
import { useOptimistic, useTransition } from "react";

export function FeatureVoteButton({
  initialVotes,
  voted,
}: {
  initialVotes: number;
  voted: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [optimistic, addOptimistic] = useOptimistic(
    { votes: initialVotes, voted },
    (curr, nextVoted: boolean) => ({
      voted: nextVoted,
      votes: curr.votes + (nextVoted ? 1 : -1),
    })
  );

  function handleVote() {
    startTransition(async () => {
      addOptimistic(!optimistic.voted); // Feedback em 0ms!
      await submitVoteServerAction();   // Se lançar erro, o React faz rollback!
    });
  }

  return (
    <button onClick={handleVote} data-pending={isPending}>
      ▲ {optimistic.votes}
    </button>
  );
}
```

## 📝 O que fazer
1. No `script.js`, localize `handleOptimisticVote(ideaId)` (`// TODO 1`) e capture um snapshot seguro antes de alterar o estado usando `const snapshot = structuredClone(ideas)`.
2. Em `// TODO 2`, atualize `ideas` imediatamente de forma imutável (alternando `upvoted` e somando `+1` ou `-1` em `votes`) e chame `renderBoard()` **antes** do `await persistVoteOnServer()`.
3. No bloco `catch` (`// TODO 3`), restaure `ideas = snapshot`, re-renderize o mural e exiba o alerta de rollback ativando o checkbox **"Forçar Erro HTTP 500 na API"** para testar a reversão!

## 💡 Dica
Use `structuredClone(estado)` (API nativa moderna da plataforma Web) para snapshots profundos de objetos e arrays em memória em vez do antigo `JSON.parse(JSON.stringify(...))`, que é mais lento e destrói `Date`, `Set` e `Map`.

## ✅ Resultado esperado
Com a rede normal, clicar em votar altera o placar instantaneamente (`0ms`) enquanto sincroniza em segundo plano (`650ms`). Ao marcar **"Simular Erro 500 no Servidor"**, o voto acende na hora, aguarda a resposta da API e **desfaz automaticamente a contagem** exibindo um banner claro de rollback!
