# Exercício 26 — Debounce na Busca

## 🎯 Objetivo
Evitar execuções excessivas durante a digitação usando uma função utilitária `debounce`.

## 📝 O que fazer
- Implemente `debounce(fn, atraso)` usando `setTimeout` e `clearTimeout`.
- Conecte o input de busca para filtrar uma lista de 12 tecnologias apenas após 300ms sem digitar.
- Exiba um contador de quantas vezes a busca real foi disparada versus o total de teclas digitadas.

## ✅ Resultado esperado
Lista filtrada com atraso suave e redução drástica no número de execuções.
