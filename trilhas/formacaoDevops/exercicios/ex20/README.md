# Exercício 20 — Estratégia Blue-Green: Promoção Imutável e Rollback Automático

## 🎯 Objetivo
Simular a virada de tráfego Blue-Green e o rollback imediato caso a nova versão falhe no healthcheck.

## 📖 Conceito (Aprenda antes de codar)
No **Blue-Green Deploy**, mantemos dois ambientes idênticos:
- **Blue** (versão atual atendendo 100% dos usuários)
- **Green** (nova versão recém-publicada)
Só viramos o roteador para **Green** se o healthcheck passar; se falhar, o tráfego continua em **Blue** com **zero downtime**.

## 📝 O que fazer
Abra o arquivo `exercicio20.js` e complete os `// TODO:`:
1. Complete `promoverDeploy(estado, greenSaudavel)`: se `greenSaudavel` for `true`, troque `ativo` para `'green'`; senão, mantenha `'blue'` e registre `rollback: true`.

## 💡 Dica
Retorne um novo objeto com `{ ativo, rollback }` sem mutar o estado original.

## ✅ Resultado esperado
```text
Tentativa 1 (falha): ativo=blue rollback=true
Tentativa 2 (ok): ativo=green rollback=false
```
