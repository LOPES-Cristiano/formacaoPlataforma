# Exercício 26 — Operadores Lógicos (`&&`, `||`, `!`) em Regras Compostas

## 🎯 Objetivo
Construir expressões de autorização seguras combinando `&&`, `||` e `!`, dominando a precedência maior do `&&` sobre o `||`.

## 📖 Conceito (Aprenda antes de codar)
Em regras de controle de acesso (RBAC), frequentemente precisamos combinar requisitos alternativos (*"ser assinante Pro OU ter convite"*) com requisitos obrigatórios (*"E ter e-mail confirmado E NÃO estar com a conta suspensa"*).

Aqui mora uma armadilha gravíssima de segurança causada pela **precedência de operadores**: na gramática do JavaScript, a negação `!` tem a maior prioridade, seguida pelo **`&&` (E)**, e só por último vem o **`||` (OU)** — exatamente como a multiplicação `*` acontece antes da soma `+`!

Veja o perigo: se você escrever `ehAdmin || temConvite && !contaSuspensa` **sem parênteses**, o motor agrupa `ehAdmin || (temConvite && !contaSuspensa)`. Resultado? Um `ehAdmin` com `contaSuspensa = true` entra no sistema livremente porque o lado esquerdo do `||` deu `true` e curto-circuitou o resto! Envolver a alternativa em parênteses `(ehAdmin || temConvite) && !contaSuspensa` blinda a regra de negócio.

```javascript
// Cenário análogo: embarque prioritário sem burlar inspeção de segurança
const vip = true;
const idoso = false;
const passouRaioX = false;

const vulneravel = vip || idoso && passouRaioX; // true! (VIP pulou o raio-X!)
const seguro = (vip || idoso) && passouRaioX; // false! (Raio-X obrigatório para todos!)
console.log({ vulneravel, seguro });
```

## 📝 O que fazer
1. Mantenha as constantes `ehAssinantePro = true`, `temConviteEspecial = false`, `emailConfirmado = true` e `contaSuspensa = true`.
2. Demonstre primeiro a falha de precedência guardando em `regraSemParenteses` a expressão `ehAssinantePro || temConviteEspecial && emailConfirmado && !contaSuspensa`.
3. Agora escreva `regraBlindada` agrupando corretamente `(ehAssinantePro || temConviteEspecial) && emailConfirmado && !contaSuspensa`, e imprima as duas linhas comparativas.

## 💡 Dica
Mesmo quando o `&&` já tiver precedência natural na sua expressão, usar parênteses explícitos ao misturar `&&` e `||` na mesma condição elimina qualquer dúvida para quem fará revisão de código (*code review*) às 3h da manhã.

## ✅ Resultado esperado
```text
Sem parênteses (vulnerável!): true
Com parênteses (acesso blindado): false
```
