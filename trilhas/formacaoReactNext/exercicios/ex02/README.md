# Exercício 02 — Contratos de `Props` Tipadas e Validação Defensiva (Mentalidade TypeScript)

## 🎯 Objetivo
Modelar contratos explícitos de `Props` com tipos literais (*union types*), propriedades opcionais com *default values* e estreitamento defensivo (*type narrowing*) para blindar componentes contra dados malformados.

## 📖 Conceito (Aprenda antes de codar)
Em projetos profissionais React + TypeScript, cada componente declara uma `interface` (ou `type`) que funciona como um **contrato na fronteira** entre quem envia os dados e quem os renderiza:

```tsx
export type DeployStatus = "ready" | "building" | "error";

export interface DeployCardProps {
  id: string;
  commitMessage: string;
  branch: string;
  status: DeployStatus;
  durationMs: number;
  environment?: "production" | "preview"; // Prop opcional!
  previewUrl?: string;
}

export function DeployCard({
  commitMessage,
  branch,
  status,
  durationMs,
  environment = "preview", // Default parameter seguro
  previewUrl,
}: DeployCardProps) {
  const seconds = (Math.max(0, durationMs) / 1000).toFixed(1);

  return (
    <article data-status={status}>
      <span>{environment.toUpperCase()}</span>
      <h3>{commitMessage}</h3>
      <p>Branch: {branch} • {seconds}s</p>
      {previewUrl ? <a href={previewUrl}>Abrir Preview</a> : null}
    </article>
  );
}
```

Em tempo de compilação o TypeScript barra erros de código, mas dados vindos de APIs externas, `JSON.parse` ou `localStorage` chegam em *runtime* como `unknown`. Por isso combinamos **tipagem estática** + **normalização defensiva** na entrada.

## 📝 O que fazer
1. No `script.js`, localize `validateAndNormalizeDeployProps(rawPayload)` e valide os campos obrigatórios (`// TODO 1`): se `id` ou `commitMessage` não forem strings não-vazias (use `.trim()`), adicione mensagens claras no array `errors`.
2. Em `// TODO 2`, faça o *narrowing* de `status`: aceite apenas `"ready"`, `"building"` ou `"error"`. Caso receba um valor fora da união (ex.: `"crashed_unknown"`), registre o erro em `errors`.
3. Em `// TODO 3`, aplique o valor padrão `"preview"` quando `environment` estiver `undefined` e garanta que `durationMs` seja um número finito `>= 0` (convertendo valores negativos em erro de contrato).

## 💡 Dica
Evite usar `any` ou `as DeployCardProps` logo após `await res.json()`. O `as` apenas silencia o compilador sem validar nada em *runtime*! Prefira validar na borda (com *type guards* ou schemas como Zod) antes de repassar as `props` aos componentes visuais.

## ✅ Resultado esperado
Os payloads **#1 (Produção)** e **#2 (Preview sem props opcionais)** devem renderizar o `<DeployCard />` perfeitamente (com `environment = "preview"` assumido por padrão no #2), enquanto os payloads **#3 (Status inválido)** e **#4 (Duração negativa / sem commit)** devem ser barrados pelo painel **Type Guard Inspector** listando cada violação do contrato.
