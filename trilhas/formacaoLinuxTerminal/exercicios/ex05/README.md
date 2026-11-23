# Exercício 05 — Lendo Arquivos: cat, head e tail

## 🎯 Objetivo
Inspecionar rapidamente o começo e o fim de arquivos de log sem abrir um editor.

## 📖 Conceito (Aprenda antes de codar)
Em servidores reais, arquivos de log podem ter milhões de linhas:
- `cat arquivo` imprime o arquivo inteiro (bom para arquivos curtos).
- `head -n 2 arquivo` mostra apenas as **2 primeiras** linhas.
- `tail -n 2 arquivo` mostra apenas as **2 últimas** linhas (os eventos mais recentes).

## 📝 O que fazer
Abra o arquivo `exercicio05.sh` e complete os `# TODO:`:
1. Imprima `--- INICIO ---` e exiba as 2 primeiras linhas de `server.log` usando `head -n 2`.
2. Imprima `--- FIM ---` e exiba as 2 últimas linhas de `server.log` usando `tail -n 2`.

## 💡 Dica
Use `head -n 2 server.log` e `tail -n 2 server.log`.

## ✅ Resultado esperado
```text
--- INICIO ---
08:00 INFO boot iniciado
08:01 INFO db conectado
--- FIM ---
08:05 WARN latencia alta
08:06 ERROR timeout redis
```
