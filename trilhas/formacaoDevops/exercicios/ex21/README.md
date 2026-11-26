# Exercício 21 — Projeto Integrador: Auditor de Prontidão para Produção (PRR)

## 🎯 Objetivo
Reunir verificações de `.env`, `healthcheck`, `multiStage` e `logsJson` em um auditor completo de Production Readiness.

## 📖 Conceito (Aprenda antes de codar)
Antes de colocar um serviço no ar, times de SRE/DevOps rodam um **Production Readiness Review (PRR)** verificando observabilidade, healthchecks, variáveis e build otimizado.

## 📝 O que fazer
Abra o arquivo `exercicio21.js` e complete os `// TODO:`:
1. Complete `avaliarProntidao(servico)` calculando a pontuação (25 pontos para cada item verdadeiro: `temEnvValidado`, `temHealthcheck`, `temMultiStage`, `temLogsJson`).
2. Classifique como `APROVADO` se `score === 100`, senão `BLOQUEADO`.

## 💡 Dica
Some 25 para cada flag verdadeira e verifique `score === 100`.

## ✅ Resultado esperado
```text
api-pagamentos: 100/100 -> APROVADO
worker-legado: 50/100 -> BLOQUEADO
```
