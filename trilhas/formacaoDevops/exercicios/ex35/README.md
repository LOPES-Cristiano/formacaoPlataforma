# Exercício 35 — Cálculo de SLO & Error Budget (SRE)

## 🎯 Objetivo
Calcular o **SLI** (Service Level Indicator), o **Error Budget** restante e decidir se novos deploys estão liberados ou congelados (*feature freeze*).

## 📖 Conceito (Aprenda antes de codar)
Na engenharia de confiabilidade (**SRE**):
- **SLO** (ex: `99.9%`): meta de confiabilidade acordada.
- **Error Budget**: margem aceitável de erro (`100% - SLO`, ou seja, `0.1%`).
- Se a taxa real de sucesso (`SLI`) ficar abaixo do `SLO`, o orçamento de erro foi estourado e o time prioriza estabilidade em vez de novas features.

## 📝 O que fazer
Abra o arquivo `exercicio35.js` e complete os `// TODO:`:
1. Complete `calcularSlo({ totalRequisicoes, requisicoesErro, sloAlvo })`:
   - `errosPermitidos = totalRequisicoes * ((100 - sloAlvo) / 100)`
   - `sli = ((totalRequisicoes - requisicoesErro) / totalRequisicoes) * 100`
   - `budgetConsumidoPct = (requisicoesErro / errosPermitidos) * 100`
   - `status = budgetConsumidoPct <= 100 ? "DEPLOY_LIBERADO" : "FREEZE_ATIVADO"`
2. Retorne `{ sli: Number(sli.toFixed(2)), budgetConsumidoPct: Number(budgetConsumidoPct.toFixed(1)), status }`.

## 💡 Dica
Com 10.000 requisições e SLO de 99.9%, o orçamento permite até 10 erros. 4 erros consomem 40% do budget; 15 erros consomem 150%.

## ✅ Resultado esperado
```text
API A: SLI=99.96% | Budget=40% | DEPLOY_LIBERADO
API B: SLI=99.85% | Budget=150% | FREEZE_ATIVADO
```
