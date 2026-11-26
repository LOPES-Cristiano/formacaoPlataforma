# Exercício 22 — Política de CORS: Verificador de Origem em Allowlist Exata

## 🎯 Objetivo
Corrigir uma configuração de CORS permissiva (`*` com credenciais) aplicando allowlist estrita de domínios confiáveis.

## 📖 Conceito (Aprenda antes de codar)
Configurar `Access-Control-Allow-Origin: *` junto com `credentials: true` (ou refletir qualquer `Origin` sem checar) permite que sites maliciosos façam requisições autenticadas em nome do usuário!
A prática segura é validar a `origin` contra uma **allowlist exata**.

## 📝 O que fazer
Abra o arquivo `exercicio22.js` e complete os `// TODO:`:
1. Complete `originPermitida(origin)` retornando `true` apenas se `origin` estiver em `ALLOWLIST`.

## 💡 Dica
Nunca use `.includes('meuapp.com')` (pois `meuapp.com.evil.com` passaria!). Use `ALLOWLIST.includes(origin)` para igualdade exata.

## ✅ Resultado esperado
```text
https://app.formacao.dev -> PERMITIDA
https://app.formacao.dev.evil.com -> BLOQUEADA
http://localhost:3000 -> BLOQUEADA
```
