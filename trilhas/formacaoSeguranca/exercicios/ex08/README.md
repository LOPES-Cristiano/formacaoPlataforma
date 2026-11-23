# Exercício 08 — Defesa contra Command Injection

## 🎯 Objetivo
Validar argumentos antes de passá-los para utilitários de sistema (ex: `ping`), bloqueando metacaracteres de shell (`;`, `|`, `&&`, `$()`).

## 📖 Conceito (Aprenda antes de codar)
**Command Injection** ocorre quando concatenamos input do usuário em `exec("ping -c 1 " + host)`.
Se o atacante envia `8.8.8.8; cat /etc/passwd`, o shell executa o segundo comando!
Defesa: **allowlist estrita** (ex: apenas letras, números, ponto e hífen para hostnames) + `execFile` sem shell.

## 📝 O que fazer
Abra o arquivo `exercicio08.js` e complete os `// TODO:`:
1. Complete `validarHostSeguro(host)` aceitando apenas strings que casem com `/^[a-zA-Z0-9.-]+$/` (sem espaços, `;`, `|`, `&`, `$`, backticks).

## 💡 Dica
Teste `typeof host === 'string' && /^[a-zA-Z0-9.-]+$/.test(host)`.

## ✅ Resultado esperado
```text
google.com -> PERMITIDO
8.8.8.8 -> PERMITIDO
google.com; cat /etc/passwd -> BLOQUEADO
$(whoami).evil.com -> BLOQUEADO
1.1.1.1 | rm -rf / -> BLOQUEADO
```
