# Exercício 56 — Currying e Pipeline Funcional

## 🎯 Objetivo
Compor pequenas funções puras usando currying e um utilitário `pipe`.

## 📝 O que fazer
Abra o arquivo `exercicio56.js` e complete os `// TODO:`:
- Implemente `pipe(...fns)` que receba funções e retorne uma função que aplica cada uma em sequência (`reduce`).
- Crie funções currificadas `multiplicarPor = (fator) => (n) => n * fator` e `somar = (x) => (n) => n + x`.
- Monte um pipeline `calcularPrecoFinal` que aplique desconto de 10%, some taxa fixa de R$ 15 e formate para `"R$ XX.XX"`.

## ✅ Resultado esperado
```text
Preço base: 200 -> Final: R$ 195.00
Preço base: 100 -> Final: R$ 105.00
```
