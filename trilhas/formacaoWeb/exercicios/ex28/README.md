# Exercício 28 — Tema Claro/Escuro Persistido

## 🎯 Objetivo
Alternar entre temas com variáveis CSS, atributo `data-theme` e persistência em `localStorage`.

## 📝 O que fazer
- Defina variáveis de tema claro em `:root` e escuro em `[data-theme="dark"]`.
- Ao carregar a página, leia a preferência salva em `localStorage` (ou `matchMedia("(prefers-color-scheme: dark)")`).
- Ao clicar no botão de alternância, troque `document.documentElement.dataset.theme`, salve no `localStorage` e atualize o texto do botão.

## ✅ Resultado esperado
Tema alternável com um clique que se mantém salvo após recarregar a página.
