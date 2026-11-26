# Exercício 04 — Variáveis de Ambiente Básicas e Fallback Seguro para Desenvolvimento Local

## 🎯 Objetivo
Ler parâmetros não sensíveis de `process.env` (simulados por objeto), converter tipos corretamente (texto para número) e aplicar valores padrão (*fallback*) seguros para facilitar o desenvolvimento local.

## 📖 Conceito (Aprenda antes de codar)
Antes de validar segredos críticos no boot, todo dev precisa dominar duas regras das variáveis de ambiente:
1. **Tudo em `process.env` chega como `string`** (ou `undefined`): `env.PORT` vale `"8080"`, nunca o número `8080`. Sempre converta com `Number()` e verifique se é válido.
2. **Fallback só é seguro para configurações neutras**: usar porta padrão `3000` ou nível de log `"info"` permite clonar e rodar o projeto localmente sem atrito. (Já senhas de banco e chaves JWT **jamais** devem ter valor padrão no código!).

## 📝 O que fazer
Abra o arquivo `exercicio04.js` e complete os `// TODO:`:
1. Complete `carregarConfigBasica(env)` retornando `{ port, appName, logLevel }`:
   - `port`: converta `env.PORT` com `Number(env.PORT)`; se não existir, for vazio ou `<= 0` / `Number.isNaN`, use `3000`.
   - `appName`: se `env.APP_NAME` existir e não for vazio após `.trim()`, use-o; senão use `"api-local"`.
   - `logLevel`: se `env.LOG_LEVEL` existir e não for vazio após `.trim()`, use-o em minúsculas (`.toLowerCase()`); senão use `"info"`.

## 💡 Dica
Teste `const portaNum = Number(env.PORT); const port = Number.isInteger(portaNum) && portaNum > 0 ? portaNum : 3000;`.

## ✅ Resultado esperado
```text
Sem env (dev): port=3000 (number) | app=api-local | log=info
Com env (prod): port=8080 (number) | app=checkout-svc | log=warn
```
