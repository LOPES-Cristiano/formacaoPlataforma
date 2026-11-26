# Exercício 32 — Controle de Acesso Baseado em Papéis (RBAC)

## 🎯 Objetivo
Implementar um motor de autorização **RBAC** seguindo o princípio do menor privilégio (*Least Privilege*) e negação por padrão (*Default Deny*).

## 📖 Conceito (Aprenda antes de codar)
**Broken Access Control (OWASP A01)** é a vulnerabilidade mais crítica em aplicações web.
No modelo **RBAC** (*Role-Based Access Control*):
- Usuários possuem papéis (`viewer`, `editor`, `admin`).
- Cada papel possui um conjunto explícito de permissões (`relatorios:ler`, `usuarios:deletar`, etc.).
- Qualquer papel desconhecido ou permissão não listada é **negada por padrão**.

## 📝 O que fazer
Abra o arquivo `exercicio32.js` e complete os `// TODO:`:
1. Complete `autorizar(usuario, permissao, matrizPermissoes)`:
   - Busque as permissões do papel `usuario?.role` em `matrizPermissoes`.
   - Se o papel não existir, retorne `false`.
   - Retorne `true` se a lista contiver `"*"` ou incluir `permissao`; senão `false`.

## 💡 Dica
Trate `usuario` nulo ou `role` inexistente sem lançar exceção (Default Deny).

## ✅ Resultado esperado
```text
viewer ler relatorio: PERMITIDO
viewer deletar usuario: NEGADO
admin deletar usuario: PERMITIDO
guest ler relatorio: NEGADO
```
