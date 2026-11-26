# Exercício 33 — Prevenção Avançada contra SSRF: Allowlist Estrita de Domínios HTTPS

## 🎯 Objetivo
Validar URLs externas antes de efetuar requisições server-side para impedir ataques de **SSRF** (Server-Side Request Forgery) contra redes internas e metadados de nuvem.

## 📖 Conceito (Aprenda antes de codar)
Em um ataque **SSRF (OWASP A10)**, o atacante faz seu servidor requisitar endereços internos como `http://169.254.169.254/latest/meta-data/` (AWS metadata) ou `http://127.0.0.1:6379`.
A defesa mais sólida combina:
1. Exigir protocolo `https:`.
2. Validar o `hostname` contra uma **allowlist explícita** de domínios confiáveis.
3. Rejeitar IPs locais/privados ou URLs malformadas.

## 📝 O que fazer
Abra o arquivo `exercicio33.js` e complete os `// TODO:`:
1. Complete `validarUrlExterna(urlStr, dominiosPermitidos)`:
   - Use `new URL(urlStr)` dentro de `try/catch`.
   - Verifique `url.protocol === "https:"` e `dominiosPermitidos.includes(url.hostname)`.
   - Retorne `true` apenas se ambos forem verdadeiros; senão `false`.

## 💡 Dica
O construtor nativo `new URL()` já normaliza e extrai `protocol` e `hostname` com segurança, evitando bypasses com `@` ou barras invertidas.

## ✅ Resultado esperado
```text
https://api.stripe.com/v1/charges -> SEGURA
http://169.254.169.254/latest/meta-data/ -> BLOQUEADA
http://127.0.0.1:8080/admin -> BLOQUEADA
https://api.stripe.com.evil.com/steal -> BLOQUEADA
```
