# Exercício 12 — Defesa contra XSS (Escapando Payloads HTML)

## 🎯 Objetivo
Neutralizar payloads de Cross-Site Scripting (`<script>`, `<img onerror=...>`) escapando caracteres HTML perigosos.

## 📖 Conceito (Aprenda antes de codar)
**XSS (Cross-Site Scripting)** acontece quando texto enviado por um usuário é inserido como HTML sem escape, permitindo executar JavaScript malicioso no navegador da vítima.
Escapar `&`, `<`, `>`, `"` e `'` transforma código executável em texto inofensivo.

## 📝 O que fazer
Abra o arquivo `exercicio12.js` e complete os `// TODO:`:
1. Complete `escapeHtml(texto)` substituindo `&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`, `"` → `&quot;` e `'` → `&#39;`.
2. Observe os payloads de ataque sendo neutralizados com segurança.

## 💡 Dica
Substitua `&` **primeiro** para não escapar os `&` das outras entidades!

## ✅ Resultado esperado
```text
&lt;script&gt;alert(1)&lt;/script&gt;
&lt;img src=x onerror=&quot;roubarCookie()&quot;&gt;
Ola, Joao &amp; Maria!
```
