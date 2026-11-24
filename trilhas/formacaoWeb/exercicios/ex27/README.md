# Exercício 27 — Copiar para Clipboard

## 🎯 Objetivo
Usar a Clipboard API (`navigator.clipboard.writeText`) com feedback visual acessível.

## 📝 O que fazer
- Crie cards com trechos de código ou cupons acompanhados de um botão "Copiar".
- Ao clicar, copie o texto com `navigator.clipboard.writeText(...)` dentro de `try/catch`.
- Altere o rótulo do botão para "Copiado!" por 2 segundos e atualize uma região `aria-live="polite"`.

## ✅ Resultado esperado
Cópia instantânea para a área de transferência com confirmação visual temporária.
