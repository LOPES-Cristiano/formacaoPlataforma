# Exercício 18 — Loops for para Processamento em Lote

## 🎯 Objetivo
Automatizar tarefas repetitivas percorrendo vários arquivos com `for` e globbing (`*.log`).

## 📖 Conceito (Aprenda antes de codar)
Em vez de repetir o mesmo comando 50 vezes, usamos um loop `for`:
```bash
for arq in *.log; do
  echo "Processando $arq"
done
```

## 📝 O que fazer
Abra o arquivo `exercicio18.sh` e complete os `# TODO:`:
1. Percorra todos os arquivos `*.log` da pasta atual usando `for arq in *.log; do`.
2. Para cada arquivo, conte suas linhas usando `LINHAS=$(wc -l "$arq")` e imprima `"$arq: $LINHAS linhas"`.

## 💡 Dica
A substituição de comando `$(...)` captura a saída de um comando dentro de uma variável.

## ✅ Resultado esperado
```text
api.log: 2 linhas
auth.log: 3 linhas
worker.log: 1 linhas
```
