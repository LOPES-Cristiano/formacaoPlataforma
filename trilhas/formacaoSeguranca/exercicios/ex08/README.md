# Exercício 08 — LGPD na Prática: Mascaramento Individual de CPF e E-mail

## 🎯 Objetivo
Remover ou mascarar dados pessoais (PII) antes de gravar logs para evitar vazamento em caso de acesso indevido.

## 📖 Conceito (Aprenda antes de codar)
Pela **LGPD**, logs não devem expor CPF, cartão ou e-mail completos em texto puro.
A prática correta é **mascarar (redaction)** antes de logar:
- CPF `123.456.789-00` → `***.***.***-00`
- E-mail `maria@empresa.com` → `m***@empresa.com`

## 📝 O que fazer
Abra o arquivo `exercicio08.js` e complete os `// TODO:`:
1. Complete `mascararCpf(cpf)` mantendo apenas os 2 últimos dígitos (`***.***.***-XX`).
2. Complete `mascararEmail(email)` mantendo apenas a 1ª letra antes do `@` seguida de `***` e o domínio.

## 💡 Dica
Para CPF use `cpf.slice(-2)`. Para e-mail divida com `const [user, dominio] = email.split('@')`.

## ✅ Resultado esperado
```text
CPF: ***.***.***-00
Email: m***@empresa.com
```
