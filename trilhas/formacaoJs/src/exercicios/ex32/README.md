# Exercício 32 — Desafio de Condicionais — Validador de Frete, Cupom e Elegibilidade

## 🎯 Objetivo
Integrar `?.`, `??`, `switch`, operadores lógicos com precedência segura e aritmética em centavos para construir um motor completo de regras de checkout.

## 📖 Conceito (Aprenda antes de codar)
Chegou a hora de unir todas as ferramentas de decisão do Módulo 3 em um cenário real de backend: um **motor de elegibilidade de frete e cupom promocional** que recebe objetos parcialmente preenchidos e não pode falhar nem sofrer coerções silenciosas!

Observe como cada ferramenta cumpre um papel cirúrgico na arquitetura da regra:
- **`?.` + `??` na camada de entrada**: extraem propriedades aninhadas opcionais (`pedido.cliente?.endereco?.regiao ?? "SUDESTE"`) e protegem contadores numéricos legítimos onde `0` não pode ser perdido (`pedido.tentativasCupom ?? 3`).
- **`switch` para tabela discreta**: mapeia a sigla da região para o custo base do frete em centavos.
- **Expressão lógica composta com parênteses**: decide isenção de frete (`assinantePrime || subtotalCentavos >= 20000`) e elegibilidade do cupom (`cupom === "BEMVINDO10" && tentativas < 3 && subtotalCentavos >= 10000`).

```javascript
// Cenário análogo: leitura defensiva + regra de isenção de taxa
const solicitacao = { usuario: { vip: false }, errosSenha: 0 };
const erros = solicitacao.errosSenha ?? 5; // Preserva 0!
const vip = solicitacao.usuario?.vip ?? false;
console.log({ erros, vip });
```

## 📝 O que fazer
1. A partir do objeto `pedido` em `exercicio32.js`, extraia com segurança `regiao = pedido.cliente?.endereco?.regiao ?? "SUDESTE"`, `ehPrime = pedido.cliente?.assinantePrime ?? false` e `tentativas = pedido.tentativasCupom ?? 3`.
2. Calcule `freteBaseCentavos` via `switch (regiao)`: `"SUDESTE"` -> `1500`, `"SUL"` -> `2000`, `"NORDESTE"` -> `2800`, `default` -> `3500`. Se `ehPrime || pedido.subtotalCentavos >= 20000`, o `freteFinalCentavos` zera (`0`), senão vale `freteBaseCentavos`.
3. Aplique `10%` de desconto sobre `subtotalCentavos` (`Math.round(pedido.subtotalCentavos * 0.10)`) **somente se** `pedido.cupom === "BEMVINDO10" && tentativas < 3 && pedido.subtotalCentavos >= 10000`; some `totalFinalCentavos = pedido.subtotalCentavos - descontoCentavos + freteFinalCentavos` e imprima as 4 linhas.

## 💡 Dica
Repare que no objeto inicial `pedido.tentativasCupom` vale `0` (primeira tentativa do cliente!). Se você usasse `|| 3` em vez de `?? 3`, `tentativas` viraria `3` e bloquearia injustamente o cupom do cliente!

## ✅ Resultado esperado
```text
Região de destino: NORDESTE
Frete aplicado: R$ 28.00
Desconto cupom: R$ 18.00
Total a pagar: R$ 190.00
```
