# Exercício 03 — Composição de Componentes Reutilizáveis (`Card`, `Badge` e `children`)

## 🎯 Objetivo
Substituir componentes monolíticos cheios de `boolean` props pelo padrão de **composição com `children` e slots**, construindo múltiplos painéis visuais a partir das mesmas primitivas `Card` e `Badge`.

## 📖 Conceito (Aprenda antes de codar)
Iniciantes em React costumam criar um único `MegaCard` com 18 props (`showChart`, `showTeamList`, `alertText`, `footerButtonLabel`...). Isso viola o princípio Aberto/Fechado e torna o componente impossível de manter.

Em React idiomático, usamos `ReactNode` na prop especial `children` (e slots nomeados como `badge` ou `footer`) para que o componente `Card` cuide **apenas da moldura visual**, sem precisar saber o que será renderizado dentro dele:

```tsx
import type { ReactNode } from "react";

interface BadgeProps {
  label: string;
  tone?: "success" | "warning" | "danger" | "info";
}

export function Badge({ label, tone = "info" }: BadgeProps) {
  return <span className={`badge badge--${tone}`}>{label}</span>;
}

interface CardProps {
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  children: ReactNode; // Qualquer JSX pode entrar aqui!
  footer?: ReactNode;
}

export function Card({ title, subtitle, badge, children, footer }: CardProps) {
  return (
    <section className="ds-card">
      <header className="ds-card__header">
        <div>
          <h3>{title}</h3>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        {badge}
      </header>
      <div className="ds-card__body">{children}</div>
      {footer ? <footer className="ds-card__footer">{footer}</footer> : null}
    </section>
  );
}
```

## 📝 O que fazer
1. No `script.js`, complete a fábrica `Badge({ label, tone })` (`// TODO 1`) aplicando a classe `ds-badge ds-badge--${tone}` (com fallback `"info"`).
2. Na fábrica `Card({ title, subtitle, badge, children, footer })` (`// TODO 2`), injete com segurança os elementos de `children` dentro de `bodyEl` e só monte o `<footer class="ds-card__footer">` quando `footer` for fornecido.
3. Na função `renderDashboard()` (`// TODO 3`), componha o **3º Card ("Segurança & WAF")** reutilizando `Card` + `Badge({ label: "Crítico", tone: "danger" })` + uma lista de regras bloqueadas como `children`.

## 💡 Dica
Prefira passar JSX pronto em props de slot (`headerAction={<Badge label="Live" />}`) em vez de passar objetos de configuração complexos (`badgeConfig={{ text: "Live", color: "green" }}`). Isso evita acoplamento e dá controle total ao componente pai!

## ✅ Resultado esperado
A grade do Design System exibirá **3 cards completamente distintos** (Latência com gráfico de barras, Plantão SRE com avatares e Segurança & WAF com regras bloqueadas), todos construídos pela mesma função `Card()` sem duplicar estrutura de cabeçalho, corpo ou rodapé.
