# Exercício 13 — Multi-Stage Build: Detector de Estágios no Dockerfile

## 🎯 Objetivo
Reconhecer e validar um `Dockerfile` multi-stage (mais de um `FROM` e uso de `COPY --from=`).

## 📖 Conceito (Aprenda antes de codar)
Em **Multi-Stage Build**, o 1º estágio (`FROM ... AS builder`) compila o projeto (TypeScript/Java/Go), e o 2º estágio (`FROM ...-alpine`) copia apenas o binário/bundle final com `COPY --from=builder`.
Resultado: imagens 5x menores e com menos ferramentas expostas para atacantes.

## 📝 O que fazer
Abra o arquivo `exercicio13.js` e complete os `// TODO:`:
1. Complete `ehMultiStage(dockerfile)` retornando `true` se houver pelo menos 2 linhas começando com `FROM ` e pelo menos 1 linha contendo `COPY --from=`.

## 💡 Dica
Conte quantas linhas começam com `FROM ` usando `.filter(...).length >= 2`.

## ✅ Resultado esperado
```text
Build simples: SINGLE-STAGE
Build producao: MULTI-STAGE
```
