# Exercício 27 — Motor de Prepared Statements: Simulando Execução Segura contra SQLi

## 🎯 Objetivo
Substituir concatenação insegura de strings SQL por **consultas parametrizadas** (Prepared Statements) e validar entradas contra payloads clássicos de SQLi.

## 📖 Conceito (Aprenda antes de codar)
**SQL Injection (OWASP A03)** ocorre quando dados do usuário são concatenados diretamente no comando SQL (ex: `' OR '1'='1`), alterando a lógica da query.
Com **Parameterized Queries**, o comando SQL (`SELECT ... WHERE email = $1`) é enviado separado dos parâmetros (`[email]`), impossibilitando que dados sejam interpretados como código SQL.

## 📝 O que fazer
Abra o arquivo `exercicio27.js` e complete os `// TODO:`:
1. Complete `construirQuerySegura(email)` retornando `{ sql: "SELECT id, nome FROM usuarios WHERE email = $1", params: [email] }`.
2. Complete `executarConsultaSimulada(query, banco)` buscando no array `banco` apenas o usuário cujo `u.email === query.params[0]` (comparação exata, sem interpretar SQL).

## 💡 Dica
Note como o payload malicioso `"admin@site.com' OR '1'='1"` é tratado como uma string literal comum e não encontra nenhum registro!

## ✅ Resultado esperado
```text
Consulta legitima: Ana Silva
Ataque SQLi bloqueado: NENHUM_USUARIO
```
