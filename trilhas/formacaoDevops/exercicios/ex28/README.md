# Exercício 28 — Probes no Kubernetes: Diferenciando Liveness, Readiness e Shutdown

## 🎯 Objetivo
Diferenciar **Liveness Probe** (o processo está vivo?) de **Readiness Probe** (o serviço está pronto para receber tráfego?).

## 📖 Conceito (Aprenda antes de codar)
Em Kubernetes e Load Balancers:
- `/healthz` (**Liveness**): retorna `200` se o processo não está travado/deadlocked. Se falhar, o orquestrador **reinicia** o container.
- `/readyz` (**Readiness**): retorna `200` somente se o processo está vivo **e** dependências críticas (ex: banco de dados e cache) estão conectadas e o serviço não está em shutdown. Se falhar, o orquestrador **remove o pod do balanceador** sem reiniciá-lo.

## 📝 O que fazer
Abra o arquivo `exercicio28.js` e complete os `// TODO:`:
1. Complete `avaliarProbes(estado)` onde `estado` tem `{ processoVivo, dbConectado, cacheConectado, emShutdown }`.
2. `liveness`: `200` se `processoVivo`, senão `503`.
3. `readiness`: `200` se `processoVivo && dbConectado && cacheConectado && !emShutdown`, senão `503`.

## 💡 Dica
Repare que durante um deploy (`emShutdown: true`), o pod continua vivo (`liveness: 200`), mas deixa de receber novas requisições (`readiness: 503`).

## ✅ Resultado esperado
```text
Normal: liveness=200 readiness=200
DB fora: liveness=200 readiness=503
Em shutdown: liveness=200 readiness=503
```
