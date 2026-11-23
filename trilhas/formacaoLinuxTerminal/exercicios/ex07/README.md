# Exercício 07 — Buscando Padrões com grep

## 🎯 Objetivo
Filtrar linhas relevantes em logs usando `grep` com flags `-i`, `-c` e `-v`.

## 📖 Conceito (Aprenda antes de codar)
`grep` é o comando mais usado no dia a dia de Linux e DevOps:
- `grep "ERROR" app.log` encontra linhas que contêm `ERROR`.
- `grep -i "error"` ignora maiúsculas/minúsculas.
- `grep -c "ERROR"` retorna apenas a **quantidade** de linhas encontradas.
- `grep -v "DEBUG"` inverte a busca (remove linhas com `DEBUG`).

## 📝 O que fazer
Abra o arquivo `exercicio07.sh` e complete os `# TODO:`:
1. Exiba todas as linhas que contêm `error` (ignorando maiúsculas/minúsculas) em `app.log` com `grep -i`.
2. Imprima `Total de erros:` e na linha seguinte conte quantas linhas têm `error` usando `grep -ic "error" app.log`.

## 💡 Dica
Você pode combinar flags como `grep -ic "error" app.log`.

## ✅ Resultado esperado
```text
2026-11-23 ERROR falha pagamento
2026-11-23 error timeout banco
Total de erros:
2
```
