# Exercício 25 — Cadeias `if / else if / else` Bem Ordenadas

## 🎯 Objetivo
Classificar faixas numéricas contínuas com `if / else if / else`, ordenando as condições da mais restritiva para a mais abrangente.

## 📖 Conceito (Aprenda antes de codar)
Quando temos três, quatro ou mais faixas de decisão (como alíquotas de imposto, níveis de alerta de latência ou bandeiras tarifárias de energia), encadeamos `if / else if / else`.

**Como o motor V8 executa essa cadeia?** Ele testa as condições estritamente na ordem em que aparecem e **para na primeira condição verdadeira**, saltando por cima de todos os `else if` restantes! Isso cria uma regra vital de ordenação: em comparações com `>=`, você **deve começar pela maior faixa (mais restritiva) e descer gradualmente**.

Imagine o desastre inverso: se você escrever `if (consumo >= 150)` no topo e `else if (consumo >= 500)` embaixo, um cliente que gastou `600 kWh` bate `true` já no `>= 150` e **nunca chega** à faixa de `500`! Ao ordenar `>= 500`, depois `>= 300`, depois `>= 150` e `else`, cada degrau superior já foi filtrado naturalmente pelos passos anteriores.

```javascript
// Cenário análogo: classificação de latência de rede
const pingMs = 140;
let nivelRede;

if (pingMs >= 200) {
  nivelRede = "Crítico";
} else if (pingMs >= 100) {
  nivelRede = "Moderado"; // 140 entra aqui porque já sabemos que é < 200!
} else {
  nivelRede = "Excelente";
}
console.log("Qualidade:", nivelRede);
```

## 📝 O que fazer
1. Dado `const consumoMensalKwh = 340;`, declare `let bandeira;` e `let tarifaPorKwh;`.
2. Monte uma cadeia `if / else if / else` ordenada do maior para o menor: `>= 500` (`"Vermelha Crítica"`, tarifa `0.95`), `>= 300` (`"Amarela de Atenção"`, tarifa `0.75`), `>= 150` (`"Verde Padrão"`, tarifa `0.60`) e `else` (`"Social Econômica"`, tarifa `0.40`).
3. Calcule o total em centavos `Math.round(consumoMensalKwh * tarifaPorKwh * 100)` e imprima o consumo, a bandeira aplicada e o valor da fatura formatado com `.toFixed(2)`.

## 💡 Dica
Note como ordenar bem elimina redundâncias: após `if (consumoMensalKwh >= 500)` dar `false`, você **não precisa** escrever `else if (consumoMensalKwh >= 300 && consumoMensalKwh < 500)` — o fato de estar no `else if` já garante matematicamente que o valor é menor que 500!

## ✅ Resultado esperado
```text
Consumo medido: 340 kWh
Bandeira tarifária: Amarela de Atenção (R$ 0.75/kWh)
Valor da fatura: R$ 255.00
```
