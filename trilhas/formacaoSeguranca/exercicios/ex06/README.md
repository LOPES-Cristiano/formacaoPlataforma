# Exercício 06 — Mapeando Dados Sensíveis: Diferenciando PII (LGPD) de Segredos de Infraestrutura

## 🎯 Objetivo
Classificar campos de um sistema em **`PII`** (Dados Pessoais — LGPD), **`SECRET`** (Credenciais e Chaves de Infraestrutura) ou **`PUBLICO`**, definindo a política correta de tratamento em logs.

## 📖 Conceito (Aprenda antes de codar)
Antes de aplicar *Secret Scanning* e mascaramento automático, todo engenheiro precisa separar dois grupos críticos de dados sensíveis:
- **`PII` (*Personally Identifiable Information* — LGPD)**: dados ligados a uma pessoa física (`cpf`, `email`, `telefone`). Se vazarem, expõem cidadãos e geram sanções legais → política em logs: **`MASCARAR`** (ex: `m***@site.com`).
- **`SECRET` (Segredos de Sistema/Infra)**: credenciais técnicas (`jwt_secret`, `database_password`, `stripe_api_key`). Se vazarem, dão controle direto ao atacante → política: **`OMITIR_E_ROTACIONAR`** (`[REDACTED]` e revogar a chave!).
- **`PUBLICO`**: metadados operacionais sem risco (`regiao`, `plano`, `versao_app`) → política: **`PERMITIDO`**.

## 📝 O que fazer
Abra o arquivo `exercicio06.js` e complete os `// TODO:`:
1. Complete `classificarCampo(nomeCampo)` normalizando `const chave = nomeCampo.toLowerCase()`:
   - Se `["cpf", "email", "telefone"].includes(chave)` → retorne `{ categoria: "PII", politicaLog: "MASCARAR" }`.
   - Se `["jwt_secret", "database_password", "stripe_api_key"].includes(chave)` → retorne `{ categoria: "SECRET", politicaLog: "OMITIR_E_ROTACIONAR" }`.
   - Caso contrário → retorne `{ categoria: "PUBLICO", politicaLog: "PERMITIDO" }`.

## 💡 Dica
Normalize `nomeCampo.toLowerCase()` para que `"CPF"` ou `"cpf"` recebam a mesma proteção.

## ✅ Resultado esperado
```text
cpf -> PII (MASCARAR)
stripe_api_key -> SECRET (OMITIR_E_ROTACIONAR)
regiao -> PUBLICO (PERMITIDO)
```
