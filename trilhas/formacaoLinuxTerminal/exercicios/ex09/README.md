# Exercício 09 — Conectando Comandos com Pipes (|)

## 🎯 Objetivo
Combinar múltiplos comandos simples usando o operador pipe (`|`) para responder perguntas complexas.

## 📖 Conceito (Aprenda antes de codar)
A filosofia Unix é: *faça uma coisa bem feita e conecte ferramentas com `|`*.
Exemplo:
`cat log.txt | grep "WARN" | wc -l`
A saída de um comando vira a entrada do próximo!

## 📝 O que fazer
Abra o arquivo `exercicio09.sh` e complete os `# TODO:`:
1. Filtre em `events.log` apenas as linhas que contêm `500` usando `grep "500"`.
2. Envie o resultado via pipe `|` para `wc -l` para contar quantos erros HTTP 500 ocorreram.

## 💡 Dica
Use `grep "500" events.log | wc -l`.

## ✅ Resultado esperado
```text
3
```
