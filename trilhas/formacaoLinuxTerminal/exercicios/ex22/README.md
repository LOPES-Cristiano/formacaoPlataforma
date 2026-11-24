# Exercício 22 — Ranking de IPs com `sort | uniq -c`

## 🎯 Objetivo
Construir um pipeline clássico de análise de acessos para contar ocorrências de endereços IP e exibir o ranking dos mais frequentes.

## 📖 Conceito (Aprenda antes de codar)
O comando `uniq` só agrupa linhas **adjacentes** idênticas. Por isso, o idioma mais famoso do Linux para contagem de frequência é:
```bash
sort arquivo.txt | uniq -c | sort -rn
```
- `sort` agrupa linhas iguais.
- `uniq -c` conta as repetições de cada linha.
- `sort -rn` ordena numericamente (`-n`) em ordem decrescente (`-r`).

## 📝 O que fazer
Abra o arquivo `exercicio22.sh` e complete os `# TODO:`:
1. Leia `ips.txt`, ordene os IPs, conte as ocorrências com `uniq -c` e ordene do maior para o menor (`sort -rn`).
2. Mostre apenas os 2 IPs mais ativos usando `head -n 2`.
3. Use `awk '{print $2 ": " $1 " requisicoes"}'` para formatar a saída de forma limpa.

## 💡 Dica
Encadeie tudo em um único pipeline: `sort ips.txt | uniq -c | sort -rn | head -n 2 | awk '...'`.

## ✅ Resultado esperado
```text
=== TOP 2 IPS ===
10.0.0.5: 4 requisicoes
192.168.1.10: 2 requisicoes
```
