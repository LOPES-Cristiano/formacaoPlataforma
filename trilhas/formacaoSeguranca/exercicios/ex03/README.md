# Exercício 03 — Encoding (Base64) vs Hashing (SHA-256) vs Criptografia: Escolhendo a Ferramenta Certa

## 🎯 Objetivo
Diferenciar conceitualmente **Encoding (Base64)**, **Hashing Unidirecional** e **Criptografia Reversível com Chave**, selecionando a ferramenta correta para cada cenário arquitetural.

## 📖 Conceito (Aprenda antes de codar)
Trocar esses três conceitos é causa frequente de vazamentos graves:
- **Encoding (`ENCODING_BASE64`)**: transforma bytes em texto ASCII apenas para **transporte** (ex: enviar um ícone pequeno dentro de um JSON). **Não há chave nem segredo**: qualquer pessoa decodifica em 1 segundo!
- **Hashing (`HASH_UNIDIRECIONAL` — SHA-256 / Scrypt / Argon2)**: caminho **sem volta**. Ideal quando precisamos conferir integridade ou validar uma senha sem **jamais** precisar ler o valor original de volta.
- **Criptografia (`CRIPTOGRAFIA_AES_GCM`)**: embaralha dados usando uma **chave secreta** e permite **reverter (descriptografar)** depois. Ideal quando o sistema precisa recuperar o dado original no futuro (ex: chave de API de um cliente para chamar um webhook).

## 📝 O que fazer
Abra o arquivo `exercicio03.js` e complete os `// TODO:`:
1. Complete `escolherMecanismo({ precisaSegredo, precisaReverter })`:
   - Se `!precisaSegredo` → retorne `"ENCODING_BASE64"`.
   - Se `precisaSegredo && !precisaReverter` → retorne `"HASH_UNIDIRECIONAL"`.
   - Se `precisaSegredo && precisaReverter` → retorne `"CRIPTOGRAFIA_AES_GCM"`.

## 💡 Dica
Pergunte sempre: *(1) é segredo?* Se não, é apenas **encoding**. *(2) o sistema precisa ler o valor original depois?* Se não, use **hash**; se sim, **criptografia**!

## ✅ Resultado esperado
```text
Enviar imagem pequena em JSON -> ENCODING_BASE64
Guardar senha de usuario no banco -> HASH_UNIDIRECIONAL
Guardar chave de API de cliente para uso futuro -> CRIPTOGRAFIA_AES_GCM
```
