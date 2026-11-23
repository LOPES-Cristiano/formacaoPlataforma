# Exercício 02 — Separação de Ambientes e Feature Flags

## 🎯 Objetivo
Controlar comportamentos por ambiente (`dev`, `staging`, `prod`) usando feature flags sem precisar de novo deploy.

## 📖 Conceito (Aprenda antes de codar)
**Feature Flags** permitem ligar/desligar funcionalidades em produção com segurança (ex.: ativar novo checkout em `dev` e `staging`, mantendo desligado em `prod` até validar).

## 📝 O que fazer
Abra o arquivo `exercicio02.js` e complete os `// TODO:`:
1. Complete `podeAtivarFeature(feature, ambiente)` verificando se a feature existe e se `ambiente` está na lista `ambientesPermitidos`.
2. Imprima se `novo_checkout` está ativo em `dev`, `staging` e `prod`.

## 💡 Dica
Use `config[feature]?.ambientesPermitidos.includes(ambiente)`.

## ✅ Resultado esperado
```text
dev: ATIVA
staging: ATIVA
prod: DESATIVADA
```
