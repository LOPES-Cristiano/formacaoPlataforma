# Exercício 14 — Orquestração Local: Ordem de Inicialização (Docker Compose)

## 🎯 Objetivo
Resolver a ordem correta de inicialização de serviços baseada em `depends_on`.

## 📖 Conceito (Aprenda antes de codar)
No `docker-compose.yml`, uma API depende do banco de dados (`depends_on: [postgres, redis]`).
Entender dependências entre serviços evita que a aplicação tente conectar antes do banco estar pronto.

## 📝 O que fazer
Abra o arquivo `exercicio14.js` e complete os `// TODO:`:
1. Complete `ordemDeSubida(servicos)` para retornar os nomes dos serviços ordenados de forma que toda dependência apareça **antes** do serviço que depende dela.

## 💡 Dica
Use uma busca recursiva (visitar cada dependência antes de adicionar o serviço atual no array de resultado).

## ✅ Resultado esperado
```text
Ordem de boot: postgres -> redis -> api -> frontend
```
