# Exercício 07 — Twelve-Factor App: Checagem de Variáveis Obrigatórias (.env)

## 🎯 Objetivo
Validar variáveis obrigatórias na inicialização da aplicação (fail-fast) antes de subir o servidor.

## 📖 Conceito (Aprenda antes de codar)
Em DevOps, configurações que mudam entre dev/staging/prod (`PORT`, `DATABASE_URL`, `JWT_SECRET`) ficam em **variáveis de ambiente**.
Uma boa prática é **falhar imediatamente no boot (fail-fast)** se alguma variável obrigatória estiver faltando, em vez de quebrar horas depois em produção.

## 📝 O que fazer
Abra o arquivo `exercicio07.js` e complete os `// TODO:`:
1. Complete a função `validarEnv(env, obrigatorias)` para retornar um array com os nomes das variáveis ausentes ou vazias.
2. Execute os dois cenários já preparados no arquivo e imprima o status de cada um.

## 💡 Dica
Use `obrigatorias.filter((chave) => !env[chave] || String(env[chave]).trim() === '')`.

## ✅ Resultado esperado
```text
Cenário 1: OK
Cenário 2: FALTANDO -> DATABASE_URL, JWT_SECRET
```
