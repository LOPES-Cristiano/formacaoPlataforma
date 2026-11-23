# Exercício 04 — Higiene de Repositório: Auditando .gitignore contra Vazamento de .env

## 🎯 Objetivo
Verificar automaticamente em Bash se arquivos sensíveis (`.env` e `*.pem`) estão protegidos no `.gitignore`.

## 📖 Conceito (Aprenda antes de codar)
Antes do primeiro commit, checar se `.env` e chaves `*.pem` estão listados no `.gitignore` previne vazamentos irreversíveis no histórico do Git.

## 📝 O que fazer
Abra o arquivo `exercicio04.sh` e complete os `# TODO:`:
1. Verifique com `grep` se `.env` está no `.gitignore` e imprima `OK: .env protegido` (ou `ALERTA: .env exposto`).
2. Verifique com `grep` se `*.pem` está no `.gitignore` e imprima `OK: *.pem protegido` (ou `ALERTA: *.pem exposto`).

## 💡 Dica
Use `if grep ".env" .gitignore > tmp.out; then ... else ... fi` (e `grep "\*.pem"` ou `grep ".pem"`).

## ✅ Resultado esperado
```text
OK: .env protegido
ALERTA: *.pem exposto
```
