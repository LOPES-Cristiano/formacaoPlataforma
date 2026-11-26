# Exercício 24 — Blue Team: Forense de access.log (Detectar IP de Brute-Force)

## 🎯 Objetivo
Investigar um arquivo `access.log` real simulado usando Bash para descobrir qual IP disparou um ataque de força bruta em `/login`.

## 📖 Conceito (Aprenda antes de codar)
Em resposta a incidentes (**Blue Team**), o primeiro passo é isolar os eventos de falha (`401` em `/login`), extrair a 1ª coluna (IP) com `awk '{print $1}'`, contar com `sort | uniq -c` e pegar o maior ofensor com `sort -rn | head -n 1`.

## 📝 O que fazer
Abra o arquivo `exercicio24.sh` e complete os `# TODO:`:
1. Filtre em `access.log` as linhas com `POST /login` e status `401` usando `grep "POST /login 401"`.
2. Extraia o IP (`awk '{print $1}'`), agrupe com `sort | uniq -c`, ordene do maior para o menor (`sort -rn`) e exiba o top 1 (`head -n 1`).

## 💡 Dica
Encadeie: `grep "POST /login 401" access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head -n 1`.

## ✅ Resultado esperado
```text
4 198.51.100.77
```
