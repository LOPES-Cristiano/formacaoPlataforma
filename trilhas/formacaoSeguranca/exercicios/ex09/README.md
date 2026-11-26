# Exercício 09 — DTO Seguro: Evitando Exposição Excessiva de Dados na API

## 🎯 Objetivo
Corrigir uma função de resposta de API que devolve o objeto inteiro do banco (vazando `passwordHash` e `resetToken`).

## 📖 Conceito (Aprenda antes de codar)
**Excessive Data Exposure (OWASP API3)** acontece quando o backend faz `res.json(usuarioDoBanco)` confiando que o frontend vai "esconder" campos sensíveis.
Qualquer pessoa abrindo o DevTools (aba Network) vê o JSON inteiro! Sempre use um **DTO com allowlist explícita** (`id`, `nome`, `email`).

## 📝 O que fazer
Abra o arquivo `exercicio09.js` e complete os `// TODO:`:
1. Complete `toPublicUserDto(user)` retornando **somente** `{ id, nome, email }`.
2. Confira no console que `passwordHash`, `resetToken` e `isAdmin` foram removidos.

## 💡 Dica
Use desestruturação: `const { id, nome, email } = user; return { id, nome, email };`.

## ✅ Resultado esperado
```text
{"id":42,"nome":"Carla","email":"carla@dev.com"}
```
