# Exercício 17 — Headers de Segurança HTTP e Cookies Protegidos

## 🎯 Objetivo
Auditar headers de resposta HTTP (`CSP`, `HSTS`, `X-Content-Type-Options`) e flags de cookie de sessão (`HttpOnly`, `Secure`, `SameSite`).

## 📖 Conceito (Aprenda antes de codar)
Headers defensivos instruem o navegador a proteger seus usuários:
- `Strict-Transport-Security` (HSTS): força HTTPS.
- `Content-Security-Policy` (CSP): restringe de onde scripts podem carregar.
- `X-Content-Type-Options: nosniff`: bloqueia MIME sniffing.
- Cookies de sessão devem ter `HttpOnly; Secure; SameSite=Strict`.

## 📝 O que fazer
Abra o arquivo `exercicio17.js` e complete os `// TODO:`:
1. Complete `auditarHeaders(headers)` retornando os nomes dos headers obrigatórios que estão ausentes.

## 💡 Dica
Verifique `['Strict-Transport-Security', 'Content-Security-Policy', 'X-Content-Type-Options']`.

## ✅ Resultado esperado
```text
API Segura: OK
API Vulneravel: FALTANDO -> Strict-Transport-Security, Content-Security-Policy
```
