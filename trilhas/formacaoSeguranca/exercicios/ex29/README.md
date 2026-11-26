# Exercício 29 — Headers HTTP de CORS: Emitindo Access-Control-Allow-Origin e Vary

## 🎯 Objetivo
Configurar políticas de **CORS** com allowlist exata de origens, evitando armadilhas clássicas como `*` com credenciais ou checagem vulnerável com `.includes()`.

## 📖 Conceito (Aprenda antes de codar)
Erros comuns de CORS expõem dados autenticados de usuários:
- Nunca reflita cegamente o header `Origin` da requisição.
- Nunca use `origin.includes("empresa.com")` — um atacante pode registrar `https://empresa.com.evil.com`!
- Use comparação exata contra um `Set` de origens permitidas (`ALLOWLIST.has(origin)`).

## 📝 O que fazer
Abra o arquivo `exercicio29.js` e complete os `// TODO:`:
1. Complete `gerarHeadersCors(origin, allowlist)`:
   - Se `allowlist.includes(origin)`, retorne `{ permitido: true, headers: { "Access-Control-Allow-Origin": origin, "Vary": "Origin" } }`.
   - Caso contrário, retorne `{ permitido: false, headers: {} }`.

## 💡 Dica
Sempre inclua `"Vary": "Origin"` quando retornar origens dinâmicas permitidas para evitar envenenamento de cache CDN.

## ✅ Resultado esperado
```text
https://app.empresa.com -> PERMITIDO
https://app.empresa.com.evil.com -> BLOQUEADO
null -> BLOQUEADO
```
