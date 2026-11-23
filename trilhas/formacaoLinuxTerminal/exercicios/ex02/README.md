# Exercício 02 — Explorando Pastas: ls e Arquivos Ocultos

## 🎯 Objetivo
Listar arquivos normais e arquivos ocultos (começados com ponto `.`) em um diretório Linux.

## 📖 Conceito (Aprenda antes de codar)
No Linux, arquivos de configuração como `.env` ou `.gitignore` começam com um ponto `.` e ficam **ocultos** por padrão.
- `ls` lista apenas arquivos visíveis.
- `ls -a` mostra **todos** os arquivos, incluindo os ocultos.

## 📝 O que fazer
Abra o arquivo `exercicio02.sh` e complete os `# TODO:`:
1. Liste apenas os arquivos visíveis da pasta atual usando `ls`.
2. Imprima a linha separadora `--- TODOS ---` com `echo`.
3. Liste todos os arquivos (incluindo `.env` e `.gitignore`) usando `ls -a`.

## 💡 Dica
Você pode inspecionar os arquivos do cenário nas abas ao lado de `script.sh`.

## ✅ Resultado esperado
```text
README.md
app.js
--- TODOS ---
.env
.gitignore
README.md
app.js
```
