# Exercício 31 — Operação Blue-Green: Chaveador Bidirecional de Versões e Tráfego

## 🎯 Objetivo
Implementar a troca atômica de tráfego entre ambientes **Blue** e **Green** com verificação de saúde prévia e suporte a rollback instantâneo.

## 📖 Conceito (Aprenda antes de codar)
No **Blue-Green Deployment**, mantemos dois ambientes idênticos: um ativo (`blue`) recebendo 100% do tráfego e outro inativo (`green`) onde a nova versão é implantada e testada.
Só viramos o roteador se o ambiente de destino estiver saudável (`healthy: true`). Se algo der errado depois, o rollback é apenas virar a chave de volta.

## 📝 O que fazer
Abra o arquivo `exercicio31.js` e complete os `// TODO:`:
1. Complete `alternarTrafego(estado)`:
   - Determine `destino = estado.ativo === "blue" ? "green" : "blue"`.
   - Se `!estado.ambientes[destino].healthy`, mantenha `estado.ativo` inalterado e retorne `{ sucesso: false, ativo: estado.ativo, motivo: "DESTINO_NAO_SAUDAVEL" }`.
   - Caso contrário, atualize `estado.ativo = destino` e retorne `{ sucesso: true, ativo: destino, versao: estado.ambientes[destino].versao }`.

## 💡 Dica
Valide a saúde do destino antes de mutar `estado.ativo`.

## ✅ Resultado esperado
```text
Tentativa 1: sucesso=false ativo=blue motivo=DESTINO_NAO_SAUDAVEL
Tentativa 2: sucesso=true ativo=green versao=v2.0.0
Rollback: sucesso=true ativo=blue versao=v1.9.0
```
