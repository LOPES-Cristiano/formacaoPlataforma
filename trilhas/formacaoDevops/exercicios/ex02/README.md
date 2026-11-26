# Exercício 02 — stdout vs stderr: Separando Saída Padrão de Fluxo de Erros

## 🎯 Objetivo
Separar mensagens normais de operação (**`stdout`**) de alertas e falhas (**`stderr`**), entendendo por que containers e ferramentas Linux tratam esses dois fluxos de forma independente.

## 📖 Conceito (Aprenda antes de codar)
Todo processo nasce com dois canais de saída separados:
- **`stdout` (Standard Output / `console.log`)**: fluxo `1`, usado para resultados normais e eventos `INFO`. Quando você faz `node app.js > relatorio.txt`, apenas o `stdout` vai para o arquivo!
- **`stderr` (Standard Error / `console.error`)**: fluxo `2`, reservado para avisos (`WARN`) e falhas (`ERROR`). Agentes do Docker, Kubernetes e CloudWatch monitoram o `stderr` separadamente para disparar alertas sem sujar a saída de dados.

## 📝 O que fazer
Abra o arquivo `exercicio02.js` e complete os `// TODO:`:
1. Complete `rotearEventos(eventos)` percorrendo a lista de objetos `{ nivel, mensagem }`.
2. Se `nivel === "INFO"`, adicione `"[INFO] " + mensagem` no array `stdout`.
3. Se `nivel === "WARN"` ou `nivel === "ERROR"`, adicione `"[" + nivel + "] " + mensagem` no array `stderr`.

## 💡 Dica
Formate cada item como `[${ev.nivel}] ${ev.mensagem}` e escolha o destino verificando `ev.nivel === "INFO"`.

## ✅ Resultado esperado
```text
STDOUT (2): [INFO] Servidor iniciado | [INFO] Job concluido
STDERR (2): [WARN] Memoria em 82% | [ERROR] Timeout no Redis
```
