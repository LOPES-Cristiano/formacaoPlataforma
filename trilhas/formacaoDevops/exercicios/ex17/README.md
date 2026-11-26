# Exercício 17 — Healthcheck Básico: Readiness Probe por Dependências (/ready)

## 🎯 Objetivo
Implementar a lógica de Readiness Probe que só retorna HTTP 200 quando todas as dependências críticas estão saudáveis.

## 📖 Conceito (Aprenda antes de codar)
Em Kubernetes e Cloud Run:
- **Liveness (`/health`)**: o processo está de pé?
- **Readiness (`/ready`)**: o serviço consegue atender requisições (banco e cache conectados)? Se não, devolve **503 Service Unavailable** para o Load Balancer não enviar tráfego.

## 📝 O que fazer
Abra o arquivo `exercicio17.js` e complete os `// TODO:`:
1. Complete `checarReadiness(deps)` retornando `{ status: 200, estado: 'READY' }` se todas as dependências forem `true`, ou `{ status: 503, estado: 'NOT_READY' }` caso contrário.

## 💡 Dica
Use `Object.values(deps).every(Boolean)`.

## ✅ Resultado esperado
```text
Cenario 1: 200 READY
Cenario 2: 503 NOT_READY
```
