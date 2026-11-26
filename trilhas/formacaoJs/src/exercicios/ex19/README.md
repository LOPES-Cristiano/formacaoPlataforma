# Exercício 19 — Pegadinha #4 (Caça-Bug) — Ponto Flutuante (`0.1 + 0.2`) e Cálculo em Centavos

## 🎯 Objetivo
Compreender por que `0.1 + 0.2 !== 0.3` em binário IEEE-754 e refatorar cálculos monetários para aritmética inteira em centavos.

## 📖 Conceito (Aprenda antes de codar)
Todo iniciante leva um susto ao rodar `0.1 + 0.2` no console e receber `0.30000000000000004`! Isso **não é um defeito exclusivo do JavaScript** — acontece igualmente em Python, Java, C e Rust quando usam ponto flutuante binário IEEE-754.

**Por que isso ocorre?** Na base 10 que usamos no papel, a fração $1/3$ gera uma dízima periódica infinita ($0.333333\dots$). Na **base 2 (binária)** do processador, apenas frações cujo denominador é potência de 2 ($1/2, 1/4, 1/8\dots$) têm representação finita! Frações como $0.1$ ($1/10$) viram a dízima binária infinita `0.0001100110011...`. Quando o motor corta essa dízima nos 53 bits da mantissa e soma com $0.2$, o arredondamento do último bit gera aquela sobra `...00004`.

Como bancos, fintechs e gateways de pagamento (como Stripe e Pagar.me) resolvem isso? **Jamais guardam ou somam dinheiro em reais/dólares com casas decimais!** Todo valor monetário é convertido e operado em **centavos inteiros** (`Math.round(valor * 100)`, onde `10 + 20 === 30` é 100% exato!) e só é dividido por `100` com `.toFixed(2)` na última linha para exibir na tela.

```javascript
// Cenário análogo: somando tarifas em centavos inteiros
const tarifaA = 19.9;
const tarifaB = 9.2;

const totalCentavos = Math.round(tarifaA * 100) + Math.round(tarifaB * 100); // 1990 + 920 = 2910
console.log("Em centavos:", totalCentavos);
console.log("Formatado: R$", (totalCentavos / 100).toFixed(2)); // "29.10"
```

## 📝 O que fazer
1. Observe o bug em `exercicio19.js`: somar `0.1 + 0.2` direto em ponto flutuante faz `totalCompra === valorPago` retornar `false`!
2. Converta `itemA`, `itemB` e `valorPago` para centavos inteiros usando `Math.round(valor * 100)` (`itemACentavos`, `itemBCentavos`, `pagoCentavos`) e some `totalCentavos = itemACentavos + itemBCentavos`.
3. Imprima `Total em centavos: 30`, `Total formatado: R$ 0.30` (usando `(totalCentavos / 100).toFixed(2)`) e `Pagamento quitado? true` (comparando `totalCentavos === pagoCentavos`).

## 💡 Dica
Lembre-se de que `.toFixed(2)` retorna uma **string** (`"0.30"`), não um `number`! Por isso nunca chame `.toFixed(2)` no meio das contas matemáticas — deixe-o exclusivamente para a formatação visual no momento do `console.log`.

## ✅ Resultado esperado
```text
Total em centavos: 30
Total formatado: R$ 0.30
Pagamento quitado? true
```
