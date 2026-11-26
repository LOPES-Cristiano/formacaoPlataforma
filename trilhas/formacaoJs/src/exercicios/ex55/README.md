# Exercício 55 — Iterando Objetos com `Object.keys`, `Object.values` e `Object.entries`

## 🎯 Objetivo
Extrair chaves, valores e pares `[chave, valor]` de objetos literais para gerar relatórios e estatísticas com `for...of`.

## 📖 Conceito (Aprenda antes de codar)
Objetos literais comuns (`{ sul: 28, sudeste: 19 }`) **não** implementam o protocolo de iteração direta do `for...of` — tentar `for (const x of obj)` dispara `TypeError: obj is not iterable`. Para percorrê-los de forma segura e previsível (ignorando propriedades herdadas do protótipo), o JavaScript oferece três métodos estáticos em `Object`.

- `Object.keys(obj)`: devolve um array com as **chaves** próprias enumeráveis (`["sul", "sudeste", ...]`).
- `Object.values(obj)`: devolve um array apenas com os **valores** correspondentes (`[28, 19, ...]`).
- `Object.entries(obj)`: devolve um array de pares `[chave, valor]`, ideal para desestruturar direto no `for (const [chave, valor] of Object.entries(obj))`.

```js
const usoCpu = { api: 35, banco: 72 };
for (const [servico, percentual] of Object.entries(usoCpu)) {
  console.log(`${servico}: ${percentual}%`);
}
```

## 📝 O que fazer
1. Use `Object.keys(latenciaPorRegiao)` para obter as regiões e imprimir `Regioes monitoradas (4): sul, sudeste, nordeste, norte` (dica: use `.length` e `.join(", ")`).
2. Use `Object.values(latenciaPorRegiao)` com um laço `for...of` para somar todas as latências, calcular a média e imprimir `Media de latencia: 36.0 ms` (com `.toFixed(1)`).
3. Use `Object.entries(latenciaPorRegiao)` com `for (const [regiao, ms] of ...)` para imprimir cada região no formato `- <regiao>: <ms>ms [<status>]`, onde `<status>` é `"OK"` se `ms < 40` ou `"ALTA"` caso contrário.

## 💡 Dica
Ao desestruturar `Object.entries(obj)` no `for...of`, lembre-se dos colchetes `const [chave, valor]` (pois cada entrada é um array de 2 posições, e não um objeto `{ chave, valor }`).

## ✅ Resultado esperado
```text
Regioes monitoradas (4): sul, sudeste, nordeste, norte
Media de latencia: 36.0 ms
- sul: 28ms [OK]
- sudeste: 19ms [OK]
- nordeste: 42ms [ALTA]
- norte: 55ms [ALTA]
```
