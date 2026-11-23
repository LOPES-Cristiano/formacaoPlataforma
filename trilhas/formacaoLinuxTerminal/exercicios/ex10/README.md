# Exercício 10 — Ranking de Ocorrências: sort e uniq -c

## 🎯 Objetivo
Descobrir quais itens mais se repetem em um arquivo usando o combo clássico `sort | uniq -c | sort -rn`.

## 📖 Conceito (Aprenda antes de codar)
`uniq` só agrupa linhas **adjacentes**! Por isso quase sempre ordenamos antes:
1. `sort` agrupa linhas iguais lado a lado.
2. `uniq -c` conta cada grupo.
3. `sort -rn` ordena do maior número para o menor (`-r` reverso, `-n` numérico).

## 📝 O que fazer
Abra o arquivo `exercicio10.sh` e complete os `# TODO:`:
1. Leia `servicos.txt`, ordene com `sort`, conte ocorrências com `uniq -c` e ordene numericamente do maior para o menor com `sort -rn`.

## 💡 Dica
Encadeie `sort servicos.txt | uniq -c | sort -rn`.

## ✅ Resultado esperado
```text
3 pagamentos
2 auth
1 catalogo
```
