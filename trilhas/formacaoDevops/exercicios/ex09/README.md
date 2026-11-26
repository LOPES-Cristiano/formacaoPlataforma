# Exercício 09 — Logs Estruturados em JSON: Campos Fixos e requestId

## 🎯 Objetivo
Gerar logs padronizados em JSON com nível, serviço, mensagem e `requestId` para facilitar buscas em produção.

## 📖 Conceito (Aprenda antes de codar)
Logs em texto solto (`deu erro no user 42`) são difíceis de indexar em ferramentas como Datadog, Grafana Loki ou Cloud Logging.
Em DevOps, usamos **Structured Logging (JSON)** com campos fixos: `level`, `service`, `requestId`, `msg`.

## 📝 O que fazer
Abra o arquivo `exercicio09.js` e complete os `// TODO:`:
1. Complete `criarLog(level, service, requestId, msg)` retornando `JSON.stringify({ level, service, requestId, msg })`.
2. Imprima o log de `INFO` e o log de `ERROR` já chamados no final do arquivo.

## 💡 Dica
Mantenha a ordem exata das propriedades: `level`, `service`, `requestId`, `msg`.

## ✅ Resultado esperado
```text
{"level":"INFO","service":"api-pagamentos","requestId":"req-101","msg":"Pedido criado"}
{"level":"ERROR","service":"api-pagamentos","requestId":"req-102","msg":"Timeout no gateway"}
```
