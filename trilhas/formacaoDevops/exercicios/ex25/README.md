# Exercício 25 — Boot Fail-Fast: Validação de Formato de URL e Força de Secrets

## 🎯 Objetivo
Implementar um validador de boot (fail-fast) que impede a aplicação de subir se variáveis obrigatórias estiverem ausentes ou fracas.

## 📖 Conceito (Aprenda antes de codar)
O padrão **Fail-Fast** evita que um serviço suba em produção e só quebre horas depois ao tentar acessar o banco ou assinar um JWT.
Validamos na inicialização:
- Presença obrigatória (`DATABASE_URL`, `JWT_SECRET`).
- Tamanho mínimo para segredos (`JWT_SECRET.length >= 16`).
- Formato válido (`DATABASE_URL` começando com `postgres://`).

## 📝 O que fazer
Abra o arquivo `exercicio25.js` e complete os `// TODO:`:
1. Complete `validarAmbiente(env)` retornando `{ ok: boolean, erros: string[] }`.
2. Verifique:
   - Se `!env.DATABASE_URL` ou não começar com `"postgres://"` -> adicione `"DATABASE_URL invalida"`.
   - Se `!env.JWT_SECRET` ou `env.JWT_SECRET.length < 16` -> adicione `"JWT_SECRET fraca ou ausente"`.
   - `ok` deve ser `erros.length === 0`.

## 💡 Dica
Acumule todos os erros antes de retornar, assim o operador corrige tudo de uma vez só.

## ✅ Resultado esperado
```text
Env invalido: ok=false | erros=DATABASE_URL invalida, JWT_SECRET fraca ou ausente
Env valido: ok=true | erros=nenhum
```
