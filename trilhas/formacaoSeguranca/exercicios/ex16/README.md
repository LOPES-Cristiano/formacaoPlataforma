# Exercício 16 — Prática com node:crypto: Decodificando Base64 e Gerando Hash SHA-256

## 🎯 Objetivo
Entender na prática por que Base64 é reversível sem chave e como gerar um hash irreversível SHA-256 com `node:crypto`.

## 📖 Conceito (Aprenda antes de codar)
- **Base64** é apenas **codificação** (qualquer pessoa decodifica instantaneamente).
- **Hash (SHA-256)** é uma função **unidirecional** de tamanho fixo (64 caracteres hex): ótimo para integridade, impossível de "desconverter" diretamente.

## 📝 O que fazer
Abra o arquivo `exercicio16.js` e complete os `// TODO:`:
1. Decodifique `tokenBase64` usando `Buffer.from(tokenBase64, 'base64').toString('utf-8')`.
2. Gere o hash SHA-256 em hexadecimal do texto decodificado usando `crypto.createHash('sha256').update(texto).digest('hex')`.

## 💡 Dica
Imprima o texto decodificado e o tamanho + primeiros 16 caracteres do hash SHA-256.

## ✅ Resultado esperado
```text
Base64 decodificado: senhaSuperSecreta123
SHA-256 (64 chars): 4285649237315409...
```
