# Exercício 20 — Projeto Final DevSecOps: Auditor de Segurança de Dockerfile

## 🎯 Objetivo
Criar um scanner estático (SAST/IaC) que identifica 3 falhas graves de segurança em um `Dockerfile` antes do deploy.

## 📖 Conceito (Aprenda antes de codar)
Em **DevSecOps**, auditamos automaticamente arquivos de infraestrutura no CI (como Trivy/Hadolint):
1. **Tag `:latest`**: build não determinístico — exija versão fixada.
2. **Segredo hardcoded**: nunca coloque `ENV .*SECRET` ou `ENV .*PASSWORD` no Dockerfile.
3. **Execução como `root`**: exija instrução `USER ` definindo um usuário sem privilégios.

## 📝 O que fazer
Abra o arquivo `exercicio20.js` e complete os `// TODO:`:
1. Complete `auditarSegurancaDocker(conteudo)` retornando um array de alertas:
2. Adicione `'EVITE_TAG_LATEST'` se alguma linha `FROM` usar `:latest`.
3. Adicione `'SEGREDO_NO_DOCKERFILE'` se alguma linha `ENV` contiver `PASSWORD` ou `SECRET`.
4. Adicione `'RODA_COMO_ROOT'` se não houver nenhuma linha começando com `USER `.

## 💡 Dica
Divida por `\n` com `.trim()` e verifique cada regra independentemente.

## ✅ Resultado esperado
```text
Dockerfile Inseguro: EVITE_TAG_LATEST, SEGREDO_NO_DOCKERFILE, RODA_COMO_ROOT
Dockerfile Seguro: APROVADO
```
