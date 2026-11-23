# Exercício 07 — Defesa contra Path Traversal (Bloqueando ../../etc/passwd)

## 🎯 Objetivo
Impedir que usuários escapem da pasta de uploads usando sequências `../` em nomes de arquivos.

## 📖 Conceito (Aprenda antes de codar)
No ataque de **Path Traversal**, o atacante solicita `/download?arquivo=../../etc/passwd`.
A defesa correta usa `path.resolve(baseDir, arquivo)` e confirma se o caminho final **ainda começa** com `baseDir + path.sep`.

## 📝 O que fazer
Abra o arquivo `exercicio07.js` e complete os `// TODO:`:
1. Complete `resolverArquivoSeguro(baseDir, nomeArquivo)` usando `path.resolve`.
2. Retorne o caminho resolvido se estiver dentro de `baseDir`, ou `null` se tentar escapar.

## 💡 Dica
Compare `const destino = path.resolve(base, nome); return destino.startsWith(base + path.sep) ? destino : null;`.

## ✅ Resultado esperado
```text
relatorio.pdf -> PERMITIDO
sub/nota.txt -> PERMITIDO
../../etc/passwd -> BLOQUEADO
../.env -> BLOQUEADO
```
