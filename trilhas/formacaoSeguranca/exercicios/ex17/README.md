# Exercício 17 — Derivação de Senhas com scryptSync e Comparação timingSafeEqual

## 🎯 Objetivo
Armazenar senhas com derivação lenta (`scryptSync` + salt) e compará-las sem vazar tempo de execução (`timingSafeEqual`).

## 📖 Conceito (Aprenda antes de codar)
Nunca guarde senhas em texto puro nem com SHA-256 simples sem salt!
- **Salt** impede ataques de Rainbow Table (duas pessoas com a mesma senha têm hashes diferentes).
- **`scrypt`** é intencionalmente lento para dificultar força bruta.
- **`crypto.timingSafeEqual`** compara buffers em tempo constante, prevenindo *timing attacks*.

## 📝 O que fazer
Abra o arquivo `exercicio17.js` e complete os `// TODO:`:
1. Complete `derivarHash(senha, salt)` usando `crypto.scryptSync(senha, salt, 32)`.
2. Complete `verificarSenha(senha, salt, hashSalvo)` usando `crypto.timingSafeEqual(atual, hashSalvo)`.

## 💡 Dica
`timingSafeEqual` exige dois `Buffer` do mesmo tamanho.

## ✅ Resultado esperado
```text
Senha correta: VALIDA
Senha errada: INVALIDA
```
