# Exercício 31 — Fluxo Completo de Credenciais: Geração de Salt Único Aleatório + Scrypt

## 🎯 Objetivo
Armazenar e verificar senhas de forma segura utilizando **Salt aleatório único** e **`crypto.scryptSync`** com comparação em tempo constante.

## 📖 Conceito (Aprenda antes de codar)
Nunca armazene senhas em texto puro nem com hashes rápidos como MD5/SHA-256!
Algoritmos de derivação de chave resistentes a GPU como **Scrypt** ou **Argon2**, combinados com um **salt único por senha**, impedem ataques de *rainbow tables* e dificultam força bruta offline.

## 📝 O que fazer
Abra o arquivo `exercicio31.js` e complete os `// TODO:`:
1. Complete `hashSenha(senha)`:
   - Gere `salt = crypto.randomBytes(16).toString("hex")`.
   - Derive `hash = crypto.scryptSync(senha, salt, 32).toString("hex")`.
   - Retorne `"${salt}:${hash}"`.
2. Complete `verificarSenha(senha, armazenado)`:
   - Separe `const [salt, hashOriginal] = armazenado.split(":")`.
   - Recalcule o hash com `scryptSync` e compare com `crypto.timingSafeEqual`.

## 💡 Dica
Duas chamadas a `hashSenha("mesmaSenha")` devem produzir resultados **diferentes** por causa do salt aleatório!

## ✅ Resultado esperado
```text
Salts unicos: true
Senha correta: true
Senha incorreta: false
```
