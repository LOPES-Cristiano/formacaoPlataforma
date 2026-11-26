# Exercício 35 — Auditoria de Dependências & Supply Chain (SCA)

## 🎯 Objetivo
Criar um gate de **SCA** (Software Composition Analysis) para bloquear builds no CI quando houver vulnerabilidades críticas/altas ou pacotes sem versão travada.

## 📖 Conceito (Aprenda antes de codar)
Ataques de **Supply Chain** exploram dependências desatualizadas ou comprometidas (como `npm audit` e Dependabot detectam).
Um policy gate automatizado no CI verifica:
1. Se há vulnerabilidades de severidade `CRITICAL` ou `HIGH`.
2. Se algum pacote está usando versão aberta como `"*"` ou `"latest"`.

## 📝 O que fazer
Abra o arquivo `exercicio35.js` e complete os `// TODO:`:
1. Complete `auditarDependencias(pacotes, cves)`:
   - Conte `bloqueantes`: CVEs com `severidade === "CRITICAL" || severidade === "HIGH"`.
   - Encontre `versoesAbertas`: nomes de pacotes cuja `versao` seja `"*"` ou `"latest"`.
   - Retorne `{ aprovado: bloqueantes === 0 && versoesAbertas.length === 0, bloqueantes, versoesAbertas }`.

## 💡 Dica
Use `.filter()` nos dois arrays para extrair exatamente os itens que violam a política.

## ✅ Resultado esperado
```text
Build bloqueado: true
CVEs bloqueantes (HIGH/CRITICAL): 2
Versoes abertas: left-pad-x
```
