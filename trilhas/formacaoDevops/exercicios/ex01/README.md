# Exercício 01 — Anatomia de um Processo e Exit Codes (0 Sucesso vs 1 Falha no Pipeline)

## 🎯 Objetivo
Compreender como pipelines de CI/CD e orquestradores decidem se uma etapa passou ou falhou usando o **Exit Code** do processo (`0` = sucesso, diferente de `0` = falha).

## 📖 Conceito (Aprenda antes de codar)
Todo programa executado no terminal devolve um número inteiro ao sistema operacional quando termina, chamado **Exit Code** (código de saída):
- **`0`**: execução concluída com sucesso — o pipeline avança para a próxima etapa.
- **`1` (ou qualquer valor `!== 0`)**: ocorreu erro — o CI/CD trava imediatamente o deploy para impedir que código quebrado chegue em produção.

Uma armadilha clássica de iniciante é imprimir `console.log("Erro nos testes")` e deixar o script encerrar normalmente com código `0`: o GitHub Actions fica **verde** mesmo com o sistema quebrado!

## 📝 O que fazer
Abra o arquivo `exercicio01.js` e complete os `// TODO:`:
1. Complete `calcularExitCode(testesPassaram, errosLint)` retornando `0` somente se `testesPassaram === true` **e** `errosLint === 0`; caso contrário, retorne `1`.
2. Complete `decidirStatusPipeline(exitCode)` retornando `"PIPELINE VERDE (AVANCAR)"` quando `exitCode === 0` ou `"PIPELINE VERMELHO (BLOQUEAR DEPLOY)"` para qualquer outro valor.

## 💡 Dica
Use comparação estrita `exitCode === 0`. Em Node.js real, encerramos um script com falha usando `process.exit(1)` ou `process.exitCode = 1`.

## ✅ Resultado esperado
```text
Run 1 -> exitCode=0 | PIPELINE VERDE (AVANCAR)
Run 2 -> exitCode=1 | PIPELINE VERMELHO (BLOQUEAR DEPLOY)
Run 3 -> exitCode=1 | PIPELINE VERMELHO (BLOQUEAR DEPLOY)
```
