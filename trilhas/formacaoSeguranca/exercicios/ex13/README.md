# Exercício 13 — Validando JWT com Segurança (Rejeitar alg: none e Expirado)

## 🎯 Objetivo
Implementar a verificação segura de um JWT HS256 bloqueando o ataque clássico `alg: "none"`, assinatura forjada e token expirado.

## 📖 Conceito (Aprenda antes de codar)
Um **JWT** tem 3 partes separadas por ponto: `header.payload.signature`.
Vulnerabilidades clássicas:
1. Aceitar `header.alg === "none"` (sem assinatura!).
2. Não verificar a assinatura HMAC-SHA256.
3. Esquecer de checar `payload.exp` (expiração).

## 📝 O que fazer
Abra o arquivo `exercicio13.js` e complete os `// TODO:`:
1. Complete `validarJwt(token, segredo, agoraSegundos)` verificando: 3 partes, `header.alg === 'HS256'`, assinatura HMAC-SHA256 em `base64url` válida e `payload.exp > agoraSegundos`.

## 💡 Dica
Calcule a assinatura com `crypto.createHmac('sha256', segredo).update(h + '.' + p).digest('base64url')`.

## ✅ Resultado esperado
```text
Token valido: ACEITO
Token alg=none: REJEITADO
Token expirado: REJEITADO
```
