# Exercício 07 — Pegadinha #3 (Caça-Bug) — Mutar Array com `.push()` Não Atualiza UI vs Spread Imutável

## 🎯 Objetivo
Corrigir o bug clássico onde mutar arrays/objetos *in-place* (`.push()`, `.splice()`, `item.done = true`) impede o React de detectar mudanças de estado porque a referência de memória continua idêntica (`Object.is(prev, next) === true`).

## 📖 Conceito (Aprenda antes de codar)
O React **não** compara profundamente todos os elementos do seu array a cada `setState` (isso seria `O(n)` e lento). Ele compara apenas o **endereço de memória (referência)** usando `Object.is(estadoAnterior, novoEstado)` em `O(1)`!

Quando você faz `tracks.push(novaFaixa)` e depois `setTracks(tracks)`, você alterou o conteúdo do mesmo array e entregou **a mesma referência** para o React. O React vê `0x4A1 === 0x4A1`, conclui que nada mudou e **aborta a renderização**!

```tsx
interface Track {
  id: string;
  title: string;
  liked: boolean;
}

// ❌ ERRADO: Muta o mesmo array em memória — o React ignora o setTracks!
function addTrackBuggy(tracks: Track[], newTrack: Track) {
  tracks.push(newTrack);
  setTracks(tracks); // Object.is(tracks, tracks) === true -> ZERO re-render!
}

// ✅ CORRETO: Operações imutáveis sempre retornam uma NOVA referência de array/objeto
const addTrack = (newTrack: Track) =>
  setTracks((prev) => [...prev, newTrack]);

const toggleLike = (id: string) =>
  setTracks((prev) =>
    prev.map((t) => (t.id === id ? { ...t, liked: !t.liked } : t))
  );

const removeTrack = (id: string) =>
  setTracks((prev) => prev.filter((t) => t.id !== id));
```

## 📝 O que fazer
1. Teste primeiro o bug no preview: clique em **"+ Adicionar Faixa"** e veja no **Inspetor de Referência** que `Object.is(prev, next)` deu `true` e a lista na tela congelou!
2. No `script.js`, refatore `handleAddTrack()` (`// TODO 1`) trocando `tracks.push(...)` por `setTracks([...tracks, novaFaixa])`.
3. Refatore `handleToggleFavorite(id)` (`// TODO 2`) usando `.map()` + `{ ...track, favorite: !track.favorite }` e `handleRemoveTrack(id)` (`// TODO 3`) usando `.filter()` sem mutar o array original!

## 💡 Dica
Cuidado também com `.sort()` e `.reverse()`! Ambos mutam o array original *in-place*. Em JavaScript moderno e TypeScript (ES2023+), prefira **`.toSorted()`**, **`.toReversed()`** e **`.toSpliced()`**, que já devolvem uma nova cópia imutável diretamente!

## ✅ Resultado esperado
Adicionar faixas, favoritar (`♥`) e remover itens criará uma **nova referência de memória** a cada ação (`Ref #1 → Ref #2 → Ref #3`), atualizando imediatamente a playlist na tela sem nenhum alerta de mutação bloqueada.
