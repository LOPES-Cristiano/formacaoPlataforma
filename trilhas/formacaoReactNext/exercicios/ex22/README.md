# Exercício 22 — Projeto 2 — Checkout Multi-Step com Validação por Etapa e Resumo Reativo

## 🎯 Objetivo
Construir um fluxo de **Checkout Multi-Step em 3 etapas** com estado unificado preservado ao avançar/voltar, validação bloqueante por etapa com foco acessível e resumo lateral reativo de preços e cupom.

## 📖 Conceito (Aprenda antes de codar)
Em fluxos longos (onboarding SaaS, abertura de conta, checkout de e-commerce), dividir a jornada em etapas reduz a carga cognitiva, mas exige que o **estado viva acima das etapas** para que clicar em **"← Voltar"** nunca apague o que o cliente já preencheu!

```tsx
interface CheckoutState {
  step: 1 | 2 | 3;
  companyName: string;
  adminEmail: string;
  plan: "pro" | "enterprise";
  addonSso: boolean;
  addonAudit: boolean;
  coupon: string;
}

export function MultiStepCheckout() {
  const [data, setData] = useState<CheckoutState>(initialState);

  // Resumo calculado de forma 100% derivada em qualquer etapa!
  const base = data.plan === "enterprise" ? 890 : 290;
  const addons = (data.addonSso ? 120 : 0) + (data.addonAudit ? 150 : 0);
  const discount = data.coupon.toUpperCase() === "REACT20" ? Math.round((base + addons) * 0.2) : 0;
  const total = base + addons - discount;

  return (
    <div className="checkout-layout">
      {data.step === 1 && <StepAccount data={data} onChange={setData} />}
      {data.step === 2 && <StepPlan data={data} onChange={setData} />}
      {data.step === 3 && <StepReview data={data} total={total} />}
      <OrderSummarySidebar total={total} discount={discount} />
    </div>
  );
}
```

## 📝 O que fazer
1. No `script.js`, localize `validateStepOne(state)` (`// TODO 1`) e exija `companyName.trim().length >= 3` e `adminEmail` contendo `@` e `.` antes de liberar o avanço da Etapa 1 para a Etapa 2.
2. Em `deriveOrderSummary(state)` (`// TODO 2`), calcule `planPrice` (`890` para `"enterprise"`, `290` para `"pro"`), some os add-ons (`120` para SSO e `150` para Auditoria) e aplique **20% de desconto** quando o cupom for `"REACT20"`.
3. Teste avançar sem preencher a Etapa 1 (conferindo `aria-invalid="true"` e foco automático), depois preencha, escolha add-ons na Etapa 2, aplique `REACT20` e finalize na Etapa 3!

## 💡 Dica
Use `aria-current="step"` no item ativo do *Stepper* visual para que leitores de tela anunciem exatamente em qual etapa do processo o usuário se encontra!

## ✅ Resultado esperado
O usuário só avança da Etapa 1 com dados válidos, preserva 100% dos campos preenchidos ao ir e voltar entre as 3 etapas, vê o resumo financeiro lateral atualizar em tempo real com o cupom `REACT20` e conclui o pedido com recibo gerado na Etapa 3.
