# Exercício 21 — Rate Limiter HTTP por IP (Status 200 OK vs 429 Too Many Requests)

## 🎯 Objetivo
Implementar um limitador de requisições por IP para bloquear tentativas excessivas de login com HTTP `429 Too Many Requests`.

## 📖 Conceito (Aprenda antes de codar)
Sem **Rate Limiting**, um bot pode testar milhares de senhas por segundo em `/login`.
Controlando quantas requisições um IP pode fazer por janela (ex: máximo **3** tentativas), barramos o brute-force automaticamente.

## 📝 O que fazer
Abra o arquivo `exercicio21.js` e complete os `// TODO:`:
1. Complete `criarRateLimiter(limite)` mantendo um contador por `ip` e retornando `'200 OK'` até o limite ou `'429 TOO_MANY_REQUESTS'` quando ultrapassar.

## 💡 Dica
Use um `Map` ou objeto `contagem[ip] = (contagem[ip] || 0) + 1`.

## ✅ Resultado esperado
```text
Req 1: 200 OK
Req 2: 200 OK
Req 3: 200 OK
Req 4: 429 TOO_MANY_REQUESTS
Req 5: 429 TOO_MANY_REQUESTS
```
