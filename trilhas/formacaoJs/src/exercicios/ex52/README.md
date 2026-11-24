# Exercício 52 — Closures e Factory Functions

## 🎯 Objetivo
Encapsular estado privado sem classes utilizando closures e funções fábrica.

## 📝 O que fazer
Abra o arquivo `exercicio52.js` e complete os `// TODO:`:
- Crie uma factory function `criarContador(valorInicial = 0, passo = 1)` que mantenha o estado privado via closure.
- Retorne os métodos `incrementar()`, `decrementar()`, `resetar()` e `valor()`.
- Instancie dois contadores independentes e comprove que alterar um não afeta o outro.

## ✅ Resultado esperado
```text
Contador A: 12
Contador B: 100
Após reset A: 10
```
