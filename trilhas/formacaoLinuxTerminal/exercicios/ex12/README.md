# Exercício 12 — Substituição de Texto com sed

## 🎯 Objetivo
Transformar texto em fluxo substituindo palavras ou configurações usando `sed`.

## 📖 Conceito (Aprenda antes de codar)
`sed` (*Stream Editor*) transforma texto linha por linha:
- `sed 's/antigo/novo/g'` substitui todas as ocorrências (`g` = global) de `antigo` por `novo`.
- Muito usado em pipelines de deploy para trocar URLs ou variáveis de ambiente.

## 📝 O que fazer
Abra o arquivo `exercicio12.sh` e complete os `# TODO:`:
1. Use `sed` para substituir `http://localhost:3000` por `https://api.prod.com` em `config.env` (dica: use `|` como separador no `sed`, pois há barras `/` na URL).

## 💡 Dica
Quando o texto tem `/`, use `sed 's|origem|destino|g' config.env`.

## ✅ Resultado esperado
```text
API_URL=https://api.prod.com
CALLBACK_URL=https://api.prod.com/auth
```
