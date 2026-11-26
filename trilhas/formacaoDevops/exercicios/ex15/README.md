# Exercício 15 — Semantic Versioning (MAJOR.MINOR.PATCH)

## 🎯 Objetivo
Automatizar o cálculo da próxima versão de release seguindo o padrão SemVer usado em pipelines CI/CD.

## 📖 Conceito (Aprenda antes de codar)
No **SemVer (`MAJOR.MINOR.PATCH`)**:
- `patch` (ex: `1.2.3` → `1.2.4`): correção de bug compatível.
- `minor` (ex: `1.2.3` → `1.3.0`): nova funcionalidade compatível (zera patch).
- `major` (ex: `1.2.3` → `2.0.0`): mudança que quebra compatibilidade (zera minor e patch).

## 📝 O que fazer
Abra o arquivo `exercicio15.js` e complete os `// TODO:`:
1. Complete `bumpVersao(atual, tipo)` tratando os tipos `patch`, `minor` e `major`.

## 💡 Dica
Separe com `atual.split('.').map(Number)` em `[major, minor, patch]`.

## ✅ Resultado esperado
```text
patch: 1.4.3
minor: 1.5.0
major: 2.0.0
```
