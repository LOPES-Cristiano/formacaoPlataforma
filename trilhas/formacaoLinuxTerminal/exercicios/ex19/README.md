# Exercício 19 — Funções e Argumentos em Scripts Bash

## 🎯 Objetivo
Organizar scripts reutilizáveis criando funções que recebem parâmetros (`$1`, `$2`).

## 📖 Conceito (Aprenda antes de codar)
Funções em Bash recebem argumentos posicionais: `$1` é o 1º argumento, `$2` é o 2º:
```bash
verificar() {
  echo "Checando $1 na porta $2"
}
verificar api 8080
```

## 📝 O que fazer
Abra o arquivo `exercicio19.sh` e complete os `# TODO:`:
1. Crie uma função `saudar_servico()` que recebe nome (`$1`) e status (`$2`) e imprime `[$2] $1`.
2. Chame `saudar_servico "api" "ONLINE"`, `saudar_servico "postgres" "ONLINE"` e `saudar_servico "redis" "DEGRADED"`.

## 💡 Dica
Em Bash, chamamos funções sem parênteses: `saudar_servico "api" "ONLINE"`.

## ✅ Resultado esperado
```text
[ONLINE] api
[ONLINE] postgres
[DEGRADED] redis
```
