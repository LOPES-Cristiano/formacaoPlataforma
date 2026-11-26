# Exercício 11 — Defesa contra SQL Injection: Validação de Entrada + Query Parametrizada

## 🎯 Objetivo
Corrigir uma consulta vulnerável a SQL Injection usando queries parametrizadas e validar contra payloads reais.

## 📖 Conceito (Aprenda antes de codar)
**SQL Injection** ocorre quando concatenamos entrada do usuário diretamente na query:
`SELECT * FROM users WHERE email = '${input}'`
Se o atacante enviar `' OR '1'='1' --`, a condição vira sempre verdadeira!
A solução definitiva é **separar o comando SQL dos parâmetros** (`SELECT ... WHERE email = $1` com `params: [input]`) e validar o formato da entrada.

## 📝 O que fazer
Abra o arquivo `exercicio11.js` e complete os `// TODO:`:
1. Complete `buscarUsuarioSeguro(email)` validando o formato de e-mail (`/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`) e retornando um objeto `{ sql: 'SELECT id, email FROM users WHERE email = $1', params: [email] }` quando válido, ou `null` quando bloqueado.

## 💡 Dica
Rejeite qualquer entrada que não passe na regex de e-mail antes mesmo de montar a query parametrizada.

## ✅ Resultado esperado
```text
ana@site.com -> PERMITIDO ($1)
' OR '1'='1' -- -> BLOQUEADO
admin'; DROP TABLE users;-- -> BLOQUEADO
```
