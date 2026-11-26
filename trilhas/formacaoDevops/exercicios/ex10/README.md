# Exercício 10 — Filtrando Logs JSON de Produção com jq (Bash)

## 🎯 Objetivo
Usar `jq` no terminal Linux para filtrar apenas eventos de erro em um arquivo de logs JSON (NDJSON).

## 📖 Conceito (Aprenda antes de codar)
`jq` é o canivete suíço de DevOps para JSON no terminal:
- `jq -r 'select(.level == "ERROR") | .service' logs.jsonl` filtra apenas os objetos com `level == "ERROR"` e extrai o campo `service` sem aspas (`-r` = raw).

## 📝 O que fazer
Abra o arquivo `exercicio10.sh` e complete os `# TODO:`:
1. Use `jq -r` em `logs.jsonl` para selecionar apenas registros onde `.level == "ERROR"` e extrair `.msg`.

## 💡 Dica
Use `jq -r 'select(.level == "ERROR") | .msg' logs.jsonl`.

## ✅ Resultado esperado
```text
Falha ao conectar no Postgres
Timeout na fila RabbitMQ
```
