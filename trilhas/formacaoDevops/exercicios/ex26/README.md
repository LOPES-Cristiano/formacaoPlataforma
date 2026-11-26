# Exercício 26 — Logger JSON Configurável: Filtro por Severidade Mínima

## 🎯 Objetivo
Criar um logger estruturado em JSON que padroniza nível, serviço, mensagem, `requestId` e filtra logs abaixo do nível mínimo configurado.

## 📖 Conceito (Aprenda antes de codar)
Logs em texto livre são difíceis de consultar em ferramentas como Datadog, Grafana Loki ou ELK.
**Structured Logging** emite cada evento como um JSON em uma única linha com campos fixos (`level`, `service`, `msg`, `requestId`), respeitando a hierarquia de severidade: `debug (10) < info (20) < warn (30) < error (40)`.

## 📝 O que fazer
Abra o arquivo `exercicio26.js` e complete os `// TODO:`:
1. Complete `criarLogger(service, minLevel)` retornando uma função `log(level, msg, meta = {})`.
2. Se a severidade de `level` for menor que `minLevel`, retorne `null` (ignorado).
3. Caso contrário, retorne `JSON.stringify({ level, service, msg, ...meta })`.

## 💡 Dica
Use um mapa de pesos `const PESOS = { debug: 10, info: 20, warn: 30, error: 40 };`.

## ✅ Resultado esperado
```text
DEBUG ignorado: true
{"level":"info","service":"checkout","msg":"Pedido criado","requestId":"req-01"}
{"level":"error","service":"checkout","msg":"Falha no gateway","requestId":"req-02","code":502}
```
