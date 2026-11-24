# Exercício 30 — Projeto Final Avançado: Resposta a Incidentes & Mascaramento de Logs (PII/Secrets)

## 🎯 Objetivo
Implementar um sanitizador de logs que mascara automaticamente dados sensíveis (**PII** e **Secrets**) antes da gravação, atendendo à LGPD e boas práticas de resposta a incidentes.

## 📖 Conceito (Aprenda antes de codar)
Durante investigações de incidentes, logs frequentemente vazam **CPFs**, **tokens Bearer** e **chaves de API** se não houver sanitização automática (*Log Redaction*).
Mascarar dados sensíveis na origem garante rastreabilidade sem criar um segundo incidente de vazamento de dados.

## 📝 O que fazer
Abra o arquivo `exercicio30.js` e complete os `// TODO:`:
1. Complete `sanitizarLog(texto)` aplicando 3 substituições com regex:
   - Substitua `Bearer [A-Za-z0-9._-]+` por `"Bearer [REDACTED]"`.
   - Substitua CPFs no formato `\d{3}\.\d{3}\.\d{3}-\d{2}` por `"***.***.***-**"`.
   - Substitua `password=[^\s&]+` por `"password=[REDACTED]"`.

## 💡 Dica
Encadeie três chamadas `.replace(/.../g, "...")` sobre `texto`.

## ✅ Resultado esperado
```text
Auth header=Bearer [REDACTED] cpf=***.***.***-** query=user=ana&password=[REDACTED]
```
