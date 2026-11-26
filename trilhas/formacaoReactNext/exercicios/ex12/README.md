# Exercício 12 — Pegadinha #5 (Caça-Bug) — Vazamento de Timer e Falta de *Cleanup* (`clearInterval` / `AbortController`)

## 🎯 Objetivo
Eliminar dois vazamentos graves de efeitos colaterais em React: intervalos zumbis que continuam rodando após desmontar o componente e *race conditions* de requisições assíncronas sem cancelamento (`AbortController`).

## 📖 Conceito (Aprenda antes de codar)
Todo `useEffect` que inicia um processo contínuo (`setInterval`, `addEventListener`) ou assíncrono (`fetch`) **obrigatoriamente** precisa saber desfazer esse trabalho na função de retorno (*cleanup*):

```tsx
useEffect(() => {
  const controller = new AbortController();

  async function loadOrderBook() {
    try {
      const res = await fetch(`/api/book?pair=${pair}`, {
        signal: controller.signal,
      });
      const data = await res.json();
      setPrice(data.price);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError("Falha de rede");
    }
  }

  loadOrderBook();
  const intervalId = window.setInterval(loadOrderBook, 3000);

  // CLEANUP: executado ao desmontar OU antes de trocar de 'pair'!
  return () => {
    window.clearInterval(intervalId);
    controller.abort();
  };
}, [pair]);
```

Sem isso, ocorrem dois desastres reais:
1. **Memory Leak**: desmontar e montar o widget empilha múltiplos timers concorrentes.
2. **Race Condition**: pedir `BTC` (demora 900ms) e logo em seguida clicar em `SOL` (responde em 150ms) faz `SOL` aparecer e ser **sobrescrito** 750ms depois pela resposta atrasada de `BTC`!

## 📝 O que fazer
1. Veja os bugs ao vivo: clique 3 vezes em **"Desmontar / Montar Widget"** (veja os timers ativos subirem sem parar!) e clique em **BTC (900ms)** seguido rapidamente de **SOL (150ms)** (veja o preço de BTC atropelar o de SOL!).
2. No `script.js`, em `startHeartbeatEffect()` (`// TODO 1`), limpe o timer no *cleanup* chamando `clearInterval(timerId)` e decrementando `activeTimersCount`.
3. Em `fetchPairQuote(pair)` (`// TODO 2`), aborte a requisição anterior (`currentAbortController?.abort()`), instancie um novo `AbortController()` e ignore respostas cujo `signal.aborted` seja `true`!

## 💡 Dica
No React 18+ em desenvolvimento, o `<StrictMode>` monta, desmonta e remonta cada componente propositalmente uma vez extra (`mount → cleanup → mount`) **exatamente para revelar efeitos sem cleanup** antes que seu código chegue aos usuários!

## ✅ Resultado esperado
Desmontar o widget reduzirá imediatamente **Timers Ativos** para `0`, e clicar rapidamente em **BTC (900ms) → SOL (150ms)** abortará a requisição antiga de BTC, mantendo na tela o preço correto de **SOL** sem *race condition*.
