# Exercício 51 — Séries Calculadas (Tabuada e Projeção de Rendimento)

## 🎯 Objetivo
Construir séries numéricas diretas (baseadas apenas no índice) e séries recorrentes (em que cada passo depende do resultado acumulado anterior).

## 📖 Conceito (Aprenda antes de codar)
Existem dois tipos fundamentais de séries geradas com laços de repetição. Na **série direta** (como uma tabuada ou tabela de conversão), cada linha depende exclusivamente da variável de controle atual: `resultado = base * multiplicador`. Se você souber o passo `i`, consegue calcular o valor imediatamente.

Já na **série recorrente** (como juros compostos, amortização ou crescimento populacional), o estado de cada período depende do estado resultante do período imediatamente anterior: `saldo = saldo * (1 + taxa)`. Por isso, mantemos uma variável mutável fora do laço que evolui progressivamente mês a mês.

```js
let capital = 500;
const taxa = 0.05; // 5% ao período

for (let periodo = 1; periodo <= 3; periodo++) {
  capital = capital * (1 + taxa);
  console.log(`Periodo ${periodo}: R$ ${capital.toFixed(2)}`);
}
```

## 📝 O que fazer
1. Imprima o cabeçalho `--- Tabuada do 7 ---` e gere com um laço `for` as multiplicações de `7 x 1` até `7 x 5` no formato `7 x i = resultado`.
2. Imprima o cabeçalho `--- Projecao de Rendimento ---`.
3. Partindo de `let saldo = 1000` e `const taxaMensal = 0.02` (2% ao mês), simule `4` meses (`mes` de `1` até `4`), atualizando `saldo = saldo * (1 + taxaMensal)` a cada mês e imprimindo `Mes X: R$ Y` com duas casas decimais (`.toFixed(2)`).

## 💡 Dica
Arredonde o `saldo` com `.toFixed(2)` **apenas na hora de exibir** no `console.log`. Lembre-se de que `.toFixed(2)` devolve uma `string` — se você reatribuir `saldo = saldo.toFixed(2)` dentro do laço, o saldo deixará de ser `number` e poderá causar concatenação ou desvios de arredondamento nos meses seguintes!

## ✅ Resultado esperado
```text
--- Tabuada do 7 ---
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
--- Projecao de Rendimento ---
Mes 1: R$ 1020.00
Mes 2: R$ 1040.40
Mes 3: R$ 1061.21
Mes 4: R$ 1082.43
```
