# Exercício 34 — Content-Security-Policy (CSP) Headers

## 🎯 Objetivo
Construir e auditar um header HTTP **Content-Security-Policy (CSP)** rigoroso para mitigar ataques de **XSS** (Cross-Site Scripting).

## 📖 Conceito (Aprenda antes de codar)
O header **CSP** instrui o navegador sobre quais origens podem carregar scripts, estilos e frames.
Boas práticas de CSP seguro:
- Definir `default-src 'self'`.
- Bloquear `object-src 'none'` e `frame-ancestors 'none'` (previne Clickjacking).
- Nunca usar `'unsafe-inline'` ou `'unsafe-eval'` em `script-src`.

## 📝 O que fazer
Abra o arquivo `exercicio34.js` e complete os `// TODO:`:
1. Complete `gerarCspHeader(diretivas)` transformando um objeto `{ "default-src": ["'self'"], ... }` em string separada por `"; "`.
2. Complete `auditarCsp(header)` retornando um array de alertas:
   - `"EVITE_UNSAFE_INLINE"` se contiver `'unsafe-inline'`
   - `"EVITE_UNSAFE_EVAL"` se contiver `'unsafe-eval'`
   - `"FALTA_DEFAULT_SRC"` se não contiver `default-src`

## 💡 Dica
Use `Object.entries(diretivas).map(([k, v]) => `${k} ${v.join(" ")}`).join("; ")`.

## ✅ Resultado esperado
```text
CSP Gerado: default-src 'self'; script-src 'self' https://cdn.empresa.com; object-src 'none'
Auditoria CSP Seguro: APROVADO
Auditoria CSP Fraco: EVITE_UNSAFE_INLINE, EVITE_UNSAFE_EVAL
```
