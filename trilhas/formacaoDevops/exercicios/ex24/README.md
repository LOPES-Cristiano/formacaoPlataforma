# Exercício 24 — GitHub Actions Matrix Build

## 🎯 Objetivo
Expandir uma matriz de build de CI/CD (`os × nodeVersion`) aplicando regras de exclusão (`exclude`) exatamente como o GitHub Actions faz.

## 📖 Conceito (Aprenda antes de codar)
Em **GitHub Actions**, `strategy.matrix` testa sua aplicação em múltiplas combinações de sistema operacional e versão de runtime em paralelo. O campo `exclude` remove combinações incompatíveis ou desnecessárias para economizar minutos de CI.

## 📝 O que fazer
Abra o arquivo `exercicio24.js` e complete os `// TODO:`:
1. Complete `expandirMatriz(osList, nodeVersions, exclude)`.
2. Gere o produto cartesiano de `osList` e `nodeVersions` como objetos `{ os, node }`.
3. Remova qualquer combinação que bata com um item em `exclude` (mesmo `os` e mesmo `node`).

## 💡 Dica
Faça dois loops `for` aninhados e use `exclude.some((ex) => ex.os === os && ex.node === node)` para filtrar.

## ✅ Resultado esperado
```text
Total de jobs: 5
ubuntu-latest @ Node 20
ubuntu-latest @ Node 22
windows-latest @ Node 20
windows-latest @ Node 22
macos-latest @ Node 22
```
