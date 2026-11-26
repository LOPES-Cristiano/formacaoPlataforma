# Exercício 12 — Otimização de Cache de Camadas no Docker

## 🎯 Objetivo
Identificar se um `Dockerfile` copia `package.json` e instala dependências **antes** de copiar o código-fonte.

## 📖 Conceito (Aprenda antes de codar)
Cada instrução no `Dockerfile` gera uma **camada (layer)** em cache.
Se você fizer `COPY . .` antes de `RUN npm ci`, qualquer alteração de 1 vírgula no código invalida o cache e obriga o Docker a baixar todos os pacotes novamente!
A ordem correta é: `COPY package*.json ./` → `RUN npm ci` → `COPY . .`.

## 📝 O que fazer
Abra o arquivo `exercicio12.js` e complete os `// TODO:`:
1. Complete `cacheOtimizado(dockerfile)` retornando `true` apenas se a linha de `COPY package` vier **antes** de `RUN npm ci`, e `RUN npm ci` vier **antes** de `COPY . .`.

## 💡 Dica
Encontre o índice (`findIndex`) de cada uma das 3 linhas e compare `idxPkg < idxNpm && idxNpm < idxAll`.

## ✅ Resultado esperado
```text
Dockerfile lento: NAO OTIMIZADO
Dockerfile rapido: OTIMIZADO
```
