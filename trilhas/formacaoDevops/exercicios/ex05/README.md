# Exercício 05 — Anatomia de um Dockerfile (Validador Básico)

## 🎯 Objetivo
Entender as 4 instruções essenciais de um `Dockerfile`: `FROM`, `WORKDIR`, `COPY` e `CMD`.

## 📖 Conceito (Aprenda antes de codar)
Todo `Dockerfile` descreve a receita para empacotar sua aplicação em um container:
1. `FROM` — imagem base (ex: `node:22-alpine`)
2. `WORKDIR` — pasta de trabalho dentro do container
3. `COPY` — copia arquivos do projeto para a imagem
4. `CMD` — comando que inicia a aplicação

## 📝 O que fazer
Abra o arquivo `exercicio05.js` e complete os `// TODO:`:
1. Complete `auditarDockerfile(conteudo)` verificando se cada instrução obrigatória (`FROM`, `WORKDIR`, `COPY`, `CMD`) aparece no início de alguma linha.
2. Retorne um array com as instruções que estão **faltando**.

## 💡 Dica
Divida o texto por `\n`, faça `.trim()` em cada linha e verifique com `.some((l) => l.startsWith(inst + ' '))`.

## ✅ Resultado esperado
```text
Dockerfile A: VALIDO
Dockerfile B: FALTANDO -> WORKDIR, CMD
```
