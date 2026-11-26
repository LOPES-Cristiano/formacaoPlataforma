# Exercício 18 — Pegadinha #6 (Caça-Bug) — Fronteira *Server vs Client Components* (`"use client"` e Vazamento de Secrets)

## 🎯 Objetivo
Dominar a fronteira de segurança e performance mais importante do **Next.js App Router**: manter chaves secretas e consultas sensíveis em **Server Components** e serializar apenas um **DTO público mínimo** ao cruzar a barreira `"use client"`.

## 📖 Conceito (Aprenda antes de codar)
No Next.js App Router, todo componente é um **Server Component por padrão** (roda exclusivamente no servidor, tem acesso seguro a `process.env.DATABASE_URL` e envia **zero KB de JS** ao navegador).

Dois erros graves acontecem quando desenvolvedores não entendem a fronteira `"use client"`:
1. Colocar `"use client"` no topo da página inteira só por causa de um botão de copiar/pagar, empurrando dependências pesadas para o bundle do cliente.
2. Passar o objeto bruto do banco (`<ClientCard user={dbUser} apiKey={process.env.SECRET} />`) para um Client Component: tudo que atravessa as `props` de um Client Component é **serializado em texto aberto no HTML/RSC Payload** visível na aba Network do navegador!

```tsx
// ✅ app/invoices/page.tsx (Server Component — seguro no servidor!)
import { PayButtonClient } from "./PayButtonClient";

export default async function InvoicePage() {
  const rawRecord = await db.invoice.findFirst(); // Usa DATABASE_URL só no server!

  // Minimização de Serialização (DTO Público limpo!)
  const publicInvoiceDto = {
    id: rawRecord.id,
    customerName: rawRecord.customerName,
    amountFormatted: "R$ 1.290,00",
    // NUNCA inclua passwordHash, cpfInterno ou STRIPE_SECRET_KEY aqui!
  };

  return (
    <main>
      <h1>Fatura {publicInvoiceDto.id}</h1>
      <PayButtonClient invoice={publicInvoiceDto} />
    </main>
  );
}
```

## 📝 O que fazer
1. Veja o alerta vermelho no **Auditor de Payload RSC**: hoje `buildClientPropsFromServer(serverRow, serverEnv)` está repassando `...serverRow` inteiro (vazando `passwordHash` e `taxInternalRiskScore`) além de `stripeSecretKey` para o navegador!
2. No `script.js`, refatore `buildClientPropsFromServer` (`// TODO 1`) retornando **exclusivamente** os campos públicos necessários para a ilha interativa: `{ id, customerName, amountFormatted, status }`.
3. Em `architectureConfig` (`// TODO 2`), mude `pageDirective` de `"use client"` para `"server-default"`, mantendo `"use client"` isolado apenas na folha `<PayNowIsland />`.

## 💡 Dica
No ecossistema Next.js, instale o pacote oficial `import "server-only"` nos arquivos que acessam banco ou secrets! Se alguém importar acidentalmente esse módulo dentro de qualquer arquivo com `"use client"`, o build quebra na hora impedindo o vazamento!

## ✅ Resultado esperado
O **Scanner de Segurança do Payload Cliente** passará de vermelho crítico para **✅ 0 Secrets Vazados**, o JSON serializado para o navegador conterá apenas os 4 campos públicos do DTO e a ilha `"use client"` continuará interativa para confirmar o pagamento!
