# Exercício 11 — Extraindo Colunas de CSV com cut e tr

## 🎯 Objetivo
Extrair colunas específicas de dados delimitados por vírgula e padronizar texto com `tr`.

## 📖 Conceito (Aprenda antes de codar)
- `cut -d "," -f 2` divide cada linha por vírgula (`-d`) e pega a 2ª coluna (`-f`).
- `tr 'a-z' 'A-Z'` converte letras minúsculas em MAIÚSCULAS.

## 📝 O que fazer
Abra o arquivo `exercicio11.sh` e complete os `# TODO:`:
1. Use `tail -n 3 usuarios.csv` para pular o cabeçalho.
2. Extraia apenas a 2ª coluna (e-mail) usando `cut -d "," -f 2`.
3. Converta todos os e-mails para letras minúsculas usando `tr 'A-Z' 'a-z'`.

## 💡 Dica
Encadeie tudo em uma única pipeline com `|`.

## ✅ Resultado esperado
```text
ana@empresa.com
bruno@empresa.com
carla@empresa.com
```
