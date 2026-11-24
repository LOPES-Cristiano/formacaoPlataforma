# Exercício 23 — Graceful Shutdown (SIGTERM)

## 🎯 Objetivo
Simular a sequência ordenada de encerramento gracioso (`SIGTERM`) para drenar requisições em andamento e fechar conexões sem perda de dados.

## 📖 Conceito (Aprenda antes de codar)
Quando o Kubernetes encerra um pod, ele envia `SIGTERM`. Um serviço resiliente executa 3 passos em ordem:
1. Para de aceitar novas conexões (`fecharServidor`).
2. Aguarda requisições em andamento terminarem (`drenarRequisicoes`).
3. Fecha pools de banco de dados e filas (`fecharBanco`).

## 📝 O que fazer
Abra o arquivo `exercicio23.js` e complete os `// TODO:`:
1. Complete `executarGracefulShutdown(passos, eventos)` como função `async`.
2. Execute na ordem exata: `await passos.fecharServidor()`, `await passos.drenarRequisicoes()`, `await passos.fecharBanco()`.
3. Se qualquer passo lançar erro, capture no `catch`, registre `"ERRO_NO_SHUTDOWN"` em `eventos` e retorne código de saída `1`; caso contrário, registre `"SHUTDOWN_LIMPO"` e retorne `0`.

## 💡 Dica
Use `try { ... return 0; } catch { ... return 1; }`.

## ✅ Resultado esperado
```text
Exit code: 0
Eventos: servidor_fechado -> requisicoes_drenadas -> banco_fechado -> SHUTDOWN_LIMPO
```
