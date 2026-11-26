# Exercício 18 — Script de Pre-Deploy Check em Bash

## 🎯 Objetivo
Escrever um script Bash que valida pré-requisitos de deploy (`Dockerfile` e `dist/server.js`) antes de publicar.

## 📖 Conceito (Aprenda antes de codar)
Scripts de *pre-flight check* evitam deploys quebrados verificando arquivos obrigatórios antes de subir a imagem para a nuvem.

## 📝 O que fazer
Abra o arquivo `exercicio18.sh` e complete os `# TODO:`:
1. Verifique com `if [ -f "Dockerfile" ]` e `if [ -f "dist/server.js" ]` se os dois arquivos existem.
2. Imprima `OK: Dockerfile` e `OK: dist/server.js` quando encontrados, e ao final `PRE-DEPLOY APROVADO`.

## 💡 Dica
Você pode inspecionar os arquivos presentes nas abas ao lado de `script.sh`.

## ✅ Resultado esperado
```text
OK: Dockerfile
OK: dist/server.js
PRE-DEPLOY APROVADO
```
