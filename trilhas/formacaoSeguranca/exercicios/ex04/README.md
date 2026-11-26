# Exercício 04 — Autenticação (401 Unauthorized) vs Autorização (403 Forbidden) e Menor Privilégio

## 🎯 Objetivo
Distinguir **Autenticação** (*"Quem é você?"* → HTTP `401`) de **Autorização** (*"O que você pode fazer?"* → HTTP `403`) aplicando o **Princípio do Menor Privilégio**.

## 📖 Conceito (Aprenda antes de codar)
Apesar do nome histórico confuso no protocolo HTTP, a regra em APIs modernas é exata:
- **`401 Unauthorized` = Falha de Autenticação**: o requisitante não está logado ou enviou um token inválido (não sabemos quem ele é).
- **`403 Forbidden` = Falha de Autorização**: sabemos quem é o usuário autenticado, mas o papel (*role*) dele não tem permissão para acessar este recurso!
- **Menor Privilégio (*Least Privilege*)**: usuários comuns recebem apenas o perfil mínimo necessário (ex: `"leitor"`), e endpoints administrativos exigem verificação explícita de `role === "admin"`.

## 📝 O que fazer
Abra o arquivo `exercicio04.js` e complete os `// TODO:`:
1. Complete `verificarAcessoRota(usuario, roleNecessaria)`:
   - Se `!usuario || !usuario.autenticado` → retorne `{ status: 401, motivo: "NAO_AUTENTICADO" }`.
   - Se `usuario.role !== roleNecessaria` → retorne `{ status: 403, motivo: "SEM_PERMISSAO" }`.
   - Caso contrário → retorne `{ status: 200, motivo: "ACESSO_PERMITIDO" }`.

## 💡 Dica
Cheque sempre a **autenticação (`401`) antes** da **autorização (`403`)**!

## ✅ Resultado esperado
```text
Visitante sem token -> 401 NAO_AUTENTICADO
Usuario leitor em /admin -> 403 SEM_PERMISSAO
Usuario admin em /admin -> 200 ACESSO_PERMITIDO
```
