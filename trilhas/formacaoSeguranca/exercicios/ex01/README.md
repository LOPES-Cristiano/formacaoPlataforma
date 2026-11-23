# Exercício 01 — Secret Scanning: Caçando Chaves Vazadas no Repositório

## 🎯 Objetivo
Usar `grep -rnE` no terminal para encontrar chaves de API (`sk_live_...` e `AKIA...`) vazadas acidentalmente no código.

## 📖 Conceito (Aprenda antes de codar)
Um dos incidentes mais comuns do mundo real é commitar chaves de API ou AWS no Git.
Ferramentas de **Secret Scanning** (como Gitleaks e GitHub Secret Scanning) buscam padrões conhecidos com Regex (`sk_live_`, `AKIA`, `ghp_`) antes do push.

## 📝 O que fazer
Abra o arquivo `exercicio01.sh` e complete os `# TODO:`:
1. Execute `grep -rnE "(sk_live_|AKIA)" src` para localizar todos os arquivos e linhas que contêm segredos expostos dentro da pasta `src`.

## 💡 Dica
As flags `-r` (recursivo), `-n` (número da linha) e `-E` (regex estendida) funcionam juntas em `grep -rnE`.

## ✅ Resultado esperado
```text
src/aws.js:2:const key = "AKIA1234567890EXAMPLE";
src/pagamentos.js:1:const stripe = "sk_live_9988776655";
```
