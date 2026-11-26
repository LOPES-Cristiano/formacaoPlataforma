# Exercício 28 — Proteção CSRF com Token em Tempo Constante

## 🎯 Objetivo
Implementar geração e validação segura de tokens **CSRF** (Cross-Site Request Forgery) usando comparação em tempo constante (`crypto.timingSafeEqual`).

## 📖 Conceito (Aprenda antes de codar)
Em um ataque **CSRF**, um site malicioso induz o navegador autenticado da vítima a enviar requisições de escrita (`POST`, `PUT`, `DELETE`) para sua API.
A defesa **Synchronizer Token Pattern** exige um token aleatório criptográfico (`crypto.randomBytes`) associado à sessão e comparado com `crypto.timingSafeEqual` para evitar *timing attacks*.

## 📝 O que fazer
Abra o arquivo `exercicio28.js` e complete os `// TODO:`:
1. Complete `gerarCsrfToken()` usando `crypto.randomBytes(16).toString("hex")`.
2. Complete `validarCsrfToken(tokenSessao, tokenRecebido)`:
   - Retorne `false` se algum deles não for string ou se tiverem tamanhos diferentes.
   - Use `crypto.timingSafeEqual(Buffer.from(tokenSessao), Buffer.from(tokenRecebido))`.

## 💡 Dica
`crypto.timingSafeEqual` lança exceção se os Buffers tiverem comprimentos diferentes — por isso verifique `bufA.length !== bufB.length` antes!

## ✅ Resultado esperado
```text
Token valido (32 hex): true
Validacao correta: true
Token forjado: false
Token ausente: false
```
