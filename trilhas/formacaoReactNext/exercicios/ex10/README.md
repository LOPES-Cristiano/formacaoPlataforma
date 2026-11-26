# Exercício 10 — Formulários Controlados, Estado `touched` e Validação Acessível (`aria-invalid`)

## 🎯 Objetivo
Construir um formulário controlado profissional em React unindo estado de valores (`values`), rastreamento de interação por campo (`touched`), associação dinâmica de `aria-describedby` e sincronização de `aria-invalid` para leitores de tela.

## 📖 Conceito (Aprenda antes de codar)
Mostrar mensagens vermelhas de erro antes mesmo do usuário terminar de digitar o primeiro caractere gera uma experiência frustrante — e deixar `aria-invalid` sem valor inicial ou apontar `aria-describedby` fixo para uma mensagem oculta faz leitores de tela anunciarem erros prematuramente no carregamento da página!

Em React moderno, combinamos `values` + `touched` + atributos ARIA sincronizados:

```tsx
export function DeveloperOnboardingForm() {
  const [values, setValues] = useState({ email: "", github: "", password: "" });
  const [touched, setTouched] = useState({ email: false, github: false, password: false });

  const emailError = !values.email.includes("@")
    ? "Informe um e-mail no formato voce@empresa.com."
    : "";
  const showEmailError = touched.email && Boolean(emailError);

  return (
    <form noValidate>
      <label htmlFor="email">E-mail Corporativo</label>
      <span id="email-hint">Formato: voce@empresa.com</span>
      <input
        id="email"
        type="email"
        value={values.email}
        aria-invalid={showEmailError ? "true" : "false"}
        aria-describedby={showEmailError ? "email-hint email-error" : "email-hint"}
        onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
      />
      {showEmailError ? (
        <p id="email-error" className="error-msg">
          <span role="img" aria-label="Erro">❌</span> {emailError}
        </p>
      ) : null}
    </form>
  );
}
```

Repare nas práticas de acessibilidade web modernas aplicadas neste laboratório:
- Todo campo começa explicitamente com `aria-invalid="false"`.
- Dicas de preenchimento (`hint`) ficam **acima** do `<input>` para não serem cobertas pelo teclado virtual ou menu de *autofill*.
- O `id` do erro só entra em `aria-describedby` **enquanto o erro estiver visível**, e no submit inválido o foco vai direto para o primeiro campo com problema!

## 📝 O que fazer
1. No `script.js`, localize `validateValues(values)` (`// TODO 1`) e implemente as 3 regras: `email` com `@` e `.`, `github` começando com `@` e pelo menos 3 caracteres, e `password` com no mínimo `8` caracteres e ao menos `1` número (`/\d/`).
2. No listener de `blur` (`// TODO 2`), marque `formState.touched[fieldName] = true` e chame `renderFormState(fieldName)` para exibir e anunciar o erro somente após a interação no campo.
3. No `submit` do formulário (`// TODO 3`), marque todos os campos como `touched: true` e, se houver erro, mova o foco (`.focus()`) para o **primeiro campo inválido**!

## 💡 Dica
Nunca desabilite o botão de `submit` silenciosamente sem explicar o motivo! Permitir clicar em **Criar Conta**, marcar todos os campos como `touched` e mover o foco (`.focus()`) para o primeiro campo inválido orienta tanto usuários de mouse quanto usuários de teclado e leitores de tela.

## ✅ Resultado esperado
Enquanto o usuário digita pela primeira vez, nenhum erro prematuro aparece. Ao sair de um campo inválido (`blur`) ou tentar enviar o formulário incompleto, a borda, a mensagem orientativa, `aria-invalid="true"` e `aria-describedby` sincronizam instantaneamente, movendo o foco para o primeiro campo pendente.
