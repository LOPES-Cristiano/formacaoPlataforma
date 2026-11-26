# Exercício 03 — Tipo `number` — Inteiros, Decimais e Separador Numérico (`1_000_000`)

## 🎯 Objetivo
Representar quantidades inteiras, frações decimais, números negativos e grandes grandezas legíveis usando o tipo primitivo `number` e o separador numérico `_`.

## 📖 Conceito (Aprenda antes de codar)
Diferentemente de linguagens como Java ou C#, que separam inteiros (`int`, `long`) de números decimais (`float`, `double`), o JavaScript unifica ambos em um **único tipo primitivo chamado `number`**. Por baixo dos panos, todo `number` ocupa exatamente **64 bits** na memória seguindo o padrão internacional **IEEE-754 de dupla precisão**.

Para escrever números decimais no código-fonte, usamos sempre o **ponto** (`.`), jamais a vírgula (`,`). Já para números grandes — como milhões de requisições ou orçamentos anuais — o ES2021 trouxe o **separador numérico (`_`)**, permitindo escrever `1_000_000` em vez de contar zeros em `1000000`.

Esse sublinhado é puro *açúcar léxico*: durante a leitura do código-fonte, o *parser* do motor V8 descarta os `_` antes mesmo de gerar o valor em memória. Isso significa que `1_000_000 === 1000000` é rigorosamente `true`!

```javascript
// Cenário análogo: métricas de um servidor de streaming
const espectadoresSimultaneos = 2_500_000;
const taxaQuadros = 59.94;
const oscilacaoSinalDb = -3.2;

console.log(espectadoresSimultaneos); // 2500000 (sem sublinhados)
console.log(espectadoresSimultaneos === 2500000); // true
```

## 📝 O que fazer
1. Declare `const usuariosAtivos = 1_250_000;` usando o separador numérico `_` para facilitar a leitura.
2. Declare `const latenciaMediaMs = 18.75;` (usando ponto decimal) e `const variacaoTermica = -4.5;`.
3. Exiba cada métrica no console conforme o resultado esperado e, na quarta linha, imprima o resultado da comparação `usuariosAtivos === 1250000`.

## 💡 Dica
Cuidado para não usar vírgula em decimais (`18,75`): em JavaScript, a vírgula fora de listas atua como operador separador de expressões ou argumentos! Além disso, o separador `_` só pode ficar *entre* dígitos (nunca no início `_100`, no fim `100_` ou colado ao ponto `18_.75`).

## ✅ Resultado esperado
```text
Usuários ativos: 1250000
Latência média (ms): 18.75
Variação térmica: -4.5
Equivale a 1250000? true
```
