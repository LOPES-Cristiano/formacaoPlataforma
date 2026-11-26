# Exercício 22 — Multi-Stage Build: Gerador Parametrizado de Dockerfile (Builder + Runtime)

## 🎯 Objetivo
Construir um gerador de `Dockerfile` multi-stage que separa a etapa de compilação (`builder`) da imagem final enxuta (`runtime`).

## 📖 Conceito (Aprenda antes de codar)
Um **Multi-Stage Dockerfile** reduz drasticamente o tamanho e a superfície de ataque da imagem de produção:
- Stage 1 (`AS builder`): instala dependências completas e executa o build.
- Stage 2 (imagem final): copia apenas os artefatos compilados (`COPY --from=builder`), roda como usuário não-root (`USER node`) e inicia a aplicação.

## 📝 O que fazer
Abra o arquivo `exercicio22.js` e complete os `// TODO:`:
1. Complete `gerarMultiStageDockerfile({ nodeVersion, port, entry })` retornando um array de linhas contendo:
   - Stage builder: `FROM node:<nodeVersion>-alpine AS builder`, `WORKDIR /app`, `COPY package*.json ./`, `RUN npm ci`, `COPY . .`, `RUN npm run build`
   - Stage final: `FROM node:<nodeVersion>-alpine`, `WORKDIR /app`, `COPY --from=builder /app/dist ./dist`, `USER node`, `EXPOSE <port>`, `CMD ["node", "<entry>"]`
2. Retorne o texto unido com `\n`.

## 💡 Dica
Use template literals para interpolar `nodeVersion`, `port` e `entry` e valide que existem exatamente 2 instruções `FROM`.

## ✅ Resultado esperado
```text
Stages encontrados: 2
Usa usuario nao-root: true
Expoe porta 3000: true
```
