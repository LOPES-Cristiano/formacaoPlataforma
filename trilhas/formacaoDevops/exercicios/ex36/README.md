# Exercício 36 — Projeto Final DevOps: Incident Runbook Automatizado (SRE)

## 🎯 Objetivo
Construir um motor de **Runbook Automatizado** que recebe alertas de monitoramento, classifica a severidade (SEV1/SEV2/SEV3) e dispara a ação de remediação correta.

## 📖 Conceito (Aprenda antes de codar)
Um **Incident Runbook** reduz o MTTR (*Mean Time To Recovery*) automatizando decisões repetitivas durante incidentes:
- **SEV1** (`errorRate >= 5` ou `down === true`): aciona plantão (`PAGE_ONCALL`) e executa `AUTO_ROLLBACK`.
- **SEV2** (`cpu >= 85` ou `latenciaMs >= 1000`): executa `SCALE_OUT` e notifica Slack.
- **SEV3** (demais casos): abre ticket de acompanhamento (`CREATE_TICKET`).

## 📝 O que fazer
Abra o arquivo `exercicio36.js` e complete os `// TODO:`:
1. Complete `executarRunbook(alerta)` retornando `{ severidade, acoes }`:
   - Se `alerta.down || alerta.errorRate >= 5` -> `{ severidade: "SEV1", acoes: ["PAGE_ONCALL", "AUTO_ROLLBACK"] }`
   - Senão se `alerta.cpu >= 85 || alerta.latenciaMs >= 1000` -> `{ severidade: "SEV2", acoes: ["SCALE_OUT", "NOTIFY_SLACK"] }`
   - Senão -> `{ severidade: "SEV3", acoes: ["CREATE_TICKET"] }`

## 💡 Dica
Avalie sempre da severidade mais crítica (`SEV1`) para a menos crítica (`SEV3`).

## ✅ Resultado esperado
```text
checkout-api -> SEV1 | Acoes: PAGE_ONCALL, AUTO_ROLLBACK
search-api -> SEV2 | Acoes: SCALE_OUT, NOTIFY_SLACK
reports-worker -> SEV3 | Acoes: CREATE_TICKET
```
