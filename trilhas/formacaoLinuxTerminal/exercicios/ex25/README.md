# Exercício 25 — Substituição em Lote com `sed`

## 🎯 Objetivo
Aplicar substituições de texto em arquivos de configuração usando `sed` com expressões regulares e flag global (`g`).

## 📖 Conceito (Aprenda antes de codar)
O `sed` (Stream Editor) permite transformar arquivos de configuração em pipelines de CI/CD sem abrir um editor interativo:
- `sed 's/antigo/novo/g'` substitui todas as ocorrências em cada linha.
- Quando o padrão contém `/` (como URLs), use outro delimitador como `|`: `sed 's|http://|https://|g'`.
- Você pode encadear múltiplas substituições com `-e`.

## 📝 O que fazer
Abra o arquivo `exercicio25.sh` e complete os `# TODO:`:
1. Leia `app.conf` com `sed`.
2. Substitua todas as ocorrências de `http://` por `https://` (use delimitador `|`).
3. Substitua `ENV=staging` por `ENV=production`.
4. Salve o resultado em `app.prod.conf` e imprima seu conteúdo com `cat app.prod.conf`.

## 💡 Dica
Use `sed -e 's|http://|https://|g' -e 's/ENV=staging/ENV=production/g' app.conf > app.prod.conf`.

## ✅ Resultado esperado
```text
ENV=production
API_URL=https://api.empresa.com
AUTH_URL=https://auth.empresa.com
```
