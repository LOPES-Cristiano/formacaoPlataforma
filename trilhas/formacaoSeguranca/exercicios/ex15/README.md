# Exercício 15 — Defesa contra SSRF: Bloqueio de IPs Privados, Loopback e Cloud Metadata

## 🎯 Objetivo
Proteger endpoints que fazem `fetch` em URLs fornecidas pelo usuário contra Server-Side Request Forgery (SSRF).

## 📖 Conceito (Aprenda antes de codar)
Em um ataque **SSRF**, o atacante faz seu servidor consultar endereços internos que não deveriam ser públicos:
- `http://127.0.0.1:8080/admin` ou `localhost`
- `http://169.254.169.254/latest/meta-data/` (credenciais de nuvem AWS/GCP!)
- Redes privadas `10.*` e `192.168.*`, ou protocolos como `file://`.

## 📝 O que fazer
Abra o arquivo `exercicio15.js` e complete os `// TODO:`:
1. Complete `urlExternaSegura(rawUrl)` usando `new URL(rawUrl)`.
2. Exija protocolo `https:` e bloqueie hosts `localhost`, `127.0.0.1`, `169.254.169.254`, e prefixos `10.` ou `192.168.`.

## 💡 Dica
Envolva `new URL(rawUrl)` em `try/catch` para retornar `false` em URLs malformadas.

## ✅ Resultado esperado
```text
https://api.github.com/users -> PERMITIDO
http://169.254.169.254/latest/meta-data/ -> BLOQUEADO
https://localhost/admin -> BLOQUEADO
http://127.0.0.1:8080 -> BLOQUEADO
file:///etc/passwd -> BLOQUEADO
```
