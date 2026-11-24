# Exercício 24 — Dark Mode com CSS Puro

## 🎯 Objetivo
Adaptar automaticamente o tema da página às preferências do sistema usando `prefers-color-scheme` e `color-scheme`.

## 📝 O que fazer
- Defina variáveis de superfície, texto, borda e destaque em `:root` para o tema claro.
- Redefina essas mesmas variáveis dentro de `@media (prefers-color-scheme: dark)` e configure `color-scheme: light dark`.
- Crie um card de artigo com título, texto e botão para validar o contraste nos dois modos.

## ✅ Resultado esperado
Interface que alterna automaticamente entre claro e escuro conforme o sistema operacional.
