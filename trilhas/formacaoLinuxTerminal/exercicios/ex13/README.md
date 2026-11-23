# Exercício 13 — Relatórios Rápidos com awk

## 🎯 Objetivo
Extrair colunas separadas por espaço e somar valores numéricos usando `awk`.

## 📖 Conceito (Aprenda antes de codar)
`awk` lê cada linha dividida em campos (`$1`, `$2`, `$3`...):
- `awk '{print $1, $3}' arquivo` imprime a 1ª e a 3ª coluna.
- `awk '{soma += $2} END {print "Total:", soma}'` soma toda a 2ª coluna!

## 📝 O que fazer
Abra o arquivo `exercicio13.sh` e complete os `# TODO:`:
1. Imprima apenas o serviço (`$1`) e a memória em MB (`$2`) de `consumo.txt` usando `awk`.
2. Na sequência, use `awk` com `END` para imprimir `Total MB: 896` somando a coluna `$2`.

## 💡 Dica
Para a soma use: `awk '{soma += $2} END {print "Total MB:", soma}' consumo.txt`.

## ✅ Resultado esperado
```text
api 256
worker 512
redis 128
Total MB: 896
```
