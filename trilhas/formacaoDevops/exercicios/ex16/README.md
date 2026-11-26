# Exercício 16 — Simulador de Pipeline CI (Lint → Test → Build)

## 🎯 Objetivo
Entender como um pipeline CI interrompe imediatamente o deploy quando qualquer etapa crítica falha.

## 📖 Conceito (Aprenda antes de codar)
Em **Integração Contínua (CI)** (GitHub Actions, GitLab CI), as etapas rodam em sequência: `lint` → `test` → `build` → `deploy`.
Se `test` falhar, o pipeline **aborta** e **nunca** executa o `deploy`.

## 📝 O que fazer
Abra o arquivo `exercicio16.js` e complete os `// TODO:`:
1. Complete `executarPipeline(etapas)` percorrendo cada etapa; se `etapa.ok` for `false`, pare imediatamente e retorne `FALHOU em <nome>`.
2. Se todas passarem, retorne `DEPLOY APROVADO`.

## 💡 Dica
Imprima `[OK] <nome>` ou `[ERRO] <nome>` durante o loop e dê `return` no primeiro erro.

## ✅ Resultado esperado
```text
[OK] lint
[ERRO] test
Resultado: FALHOU em test
```
