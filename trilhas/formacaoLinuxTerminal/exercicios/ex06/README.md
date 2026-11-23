# Exercício 06 — Redirecionamento (>, >>) e Contagem (wc -l)

## 🎯 Objetivo
Gravar saídas de comandos em arquivos e contar linhas com `wc -l`.

## 📖 Conceito (Aprenda antes de codar)
- `comando > arquivo` **cria ou sobrescreve** o arquivo com a saída.
- `comando >> arquivo` **adiciona (append)** no final sem apagar o conteúdo anterior.
- `wc -l arquivo` conta quantas linhas existem.

## 📝 O que fazer
Abra o arquivo `exercicio06.sh` e complete os `# TODO:`:
1. Crie o arquivo `deploy.txt` com a linha `etapa 1: lint` usando `echo ... > deploy.txt`.
2. Adicione `etapa 2: test` e `etapa 3: build` no final do arquivo usando `>>`.
3. Exiba o conteúdo de `deploy.txt` com `cat`.
4. Exiba o total de linhas usando `wc -l deploy.txt`.

## 💡 Dica
Cuidado para não usar `>` na segunda linha, senão você apaga a primeira!

## ✅ Resultado esperado
```text
etapa 1: lint
etapa 2: test
etapa 3: build
3
```
