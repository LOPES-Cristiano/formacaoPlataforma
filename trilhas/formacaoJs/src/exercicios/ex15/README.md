# Exercício 15 — Pegadinha #2 (Caça-Bug) — Coerção Implícita (`"10" + 5` vs `"10" - 5`)

## 🎯 Objetivo
Diagnosticar e corrigir bugs de coerção implícita causados pela sobrecarga do operador `+` entre `string` e `number`.

## 📖 Conceito (Aprenda antes de codar)
Por que `"10" - 5` resulta no número `5`, enquanto `"10" + 5` resulta na string `"105"`? Esse comportamento aparentemente contraditório vem das *Abstract Operations* definidas na especificação ECMAScript para cada operador.

Os operadores `-`, `*`, `/` e `%` são **exclusivamente matemáticos**: ao encontrar uma `string`, o motor invoca internamente `ToNumber()`, convertendo `"10"` em `10` antes de subtrair. Já o operador binário `+` é **sobrecarregado** (tem dupla função: soma numérica *ou* concatenação de texto). Pela regra do motor, basta que **qualquer um dos dois lados** seja `string` para o `+` converter o outro lado em texto (`ToString()`) e colar os caracteres!

Em sistemas financeiros ou carrinhos de compra onde dados chegam de `<input>` ou JSON mal tipado como strings, o cálculo de desconto (`-`) parece funcionar por pura sorte, mas na linha seguinte a soma do frete (`+`) transforma `85 + "20"` em `"8520"` — cobrando R$ 8.520,00 do cliente!

```javascript
// Cenário análogo: cálculo de pontuação vindo de formulário
const baseInput = "50";
const penalidadeInput = "10";
const bonusInput = "5";

const parcial = baseInput - penalidadeInput; // 40 (number por coerção do '-')
const errado = parcial + bonusInput; // "405" (string por coerção do '+'!)
const correto = Number(baseInput) - Number(penalidadeInput) + Number(bonusInput); // 45
console.log({ errado, correto });
```

## 📝 O que fazer
1. Analise o bug em `exercicio15.js`: `precoProdutoInput - descontoInput` vira o número `85`, mas somar `freteInput` (`"20"`) com `+` concatena tudo gerando a string `"8520"`!
2. Converta explicitamente as três entradas (`precoProdutoInput`, `descontoInput` e `freteInput`) com `Number(...)` antes de realizar os cálculos.
3. Verifique que `subtotalComDesconto` imprime `85`, `totalFinal` imprime `105` e `typeof totalFinal` imprime `number`.

## 💡 Dica
Cuidado também com a ordem de avaliação da esquerda para a direita: `10 + 20 + "5"` soma `10 + 20` primeiro (`30`) e depois concatena com `"5"`, virando `"305"`! Já `"5" + 10 + 20` vira `"51020"`. Converta entradas na fronteira do sistema com `Number()` e nunca dependa de coerção implícita.

## ✅ Resultado esperado
```text
Subtotal com desconto: 85
Total final do pedido: 105
Tipo do total: number
```
