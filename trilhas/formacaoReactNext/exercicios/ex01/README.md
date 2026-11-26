# Exercício 01 — Imperativo vs Declarativo (`UI = f(state)`) — Por Que o React Existe

## 🎯 Objetivo
Compreender na prática por que manipular o DOM manualmente leva a interfaces desincronizadas e implementar o modelo mental central do React: a interface inteira derivada como função pura do estado (`UI = f(state)`).

## 📖 Conceito (Aprenda antes de codar)
No **JavaScript imperativo**, cada clique exige que você lembre de atualizar manualmente todos os elementos da tela afetados por aquela mudança (contador no topo, subtotal, selo de desconto, estado `disabled` do botão). Basta esquecer **uma** linha em **um** evento para criar um bug visual silencioso (*UI drift*).

O **React** resolve isso invertendo a responsabilidade: você nunca altera um `<span>` diretamente. Você descreve **como a UI deve parecer para qualquer estado** e chama `setState` para trocar o estado. O motor declarativo recalcula a visão automaticamente:

```tsx
interface PlanState {
  seats: number;
  plan: "starter" | "pro";
  annualBilling: boolean;
}

export function TeamPlanConfigurator() {
  const [state, setState] = useState<PlanState>({
    seats: 3,
    plan: "pro",
    annualBilling: true,
  });

  // UI derivada puramente do estado (sem risco de dessincronizar!)
  const unitPrice = state.plan === "pro" ? 49 : 19;
  const rawTotal = state.seats * unitPrice;
  const finalTotal = state.annualBilling ? Math.round(rawTotal * 0.8) : rawTotal;
  const canCheckout = state.seats >= 1 && state.seats <= 50;

  return (
    <section>
      <header>Assentos ativos: {state.seats}</header>
      <strong>R$ {finalTotal}/mês</strong>
      {state.annualBilling ? <span>Economia de 20% aplicada</span> : null}
      <button disabled={!canCheckout}>Confirmar assinatura</button>
    </section>
  );
}
```

No laboratório ao lado, o painel **Imperativo** já sofre de dessincronização quando você remove assentos ou troca o ciclo. Sua missão é completar o motor **Declarativo** (`computePlanView` + `setState`).

## 📝 O que fazer
1. No `script.js`, localize a função `computePlanView(currentState)` marcada com `// TODO 1` e calcule corretamente `unitPrice` (`49` para `"pro"`, `19` para `"starter"`), `subtotal`, `discount` (`20%` quando `annualBilling` for `true`) e `finalTotal`.
2. Ainda em `computePlanView`, defina `canCheckout` como `true` apenas quando `seats >= 1 && seats <= 50` (`// TODO 2`).
3. Na função `setState(updater)` (`// TODO 3`), chame `renderDeclarativePanel()` logo após atualizar `declarativeState` para que qualquer ação re-renderize todos os pontos da UI automaticamente.

## 💡 Dica
Em entrevistas de React, quando perguntarem *"Qual problema fundamental o React resolve?"*, evite responder *"velocidade do Virtual DOM"*. A resposta sênior é **previsibilidade de estado**: eliminar mutações manuais espalhadas garantindo que `UI = f(state)` em 100% das transições.

## ✅ Resultado esperado
Ao clicar em **+ Assento**, **- Assento**, **Zerar** ou alternar **Plano / Cobrança Anual**, o painel Imperativo continuará exibindo inconsistências propositais, enquanto o painel Declarativo atualizará instantaneamente o badge de topo, o valor mensal, o selo de 20% OFF, o JSON do estado e o bloqueio do botão quando `seats === 0`.
