# Exercício 26 — Canary Rollout por Percentual de Tráfego

## 🎯 Objetivo
Implementar o roteamento determinístico de **Canary Release** direcionando uma porcentagem controlada de usuários para a nova versão.

## 📖 Conceito (Aprenda antes de codar)
No **Canary Rollout**, liberamos uma nova versão gradualmente (ex: 10% → 25% → 50% → 100%) para limitar o raio de impacto (*blast radius*).
Usando o bucket determinístico do usuário (`0..99`), o mesmo usuário sempre cai na mesma versão enquanto o percentual não muda.

## 📝 O que fazer
Abra o arquivo `exercicio26.js` e complete os `// TODO:`:
1. Complete `rotearCanary(bucket, percentualCanary)`:
   - Se `bucket < percentualCanary`, retorne `"canary"`; senão retorne `"stable"`.
2. Complete `avaliarPromocao(taxaErroCanary, limiteErro)`:
   - Retorne `"ABORTAR_ROLLOUT"` se `taxaErroCanary > limiteErro`, senão `"PROMOVER"`.

## 💡 Dica
Para `percentualCanary = 20`, buckets `0..19` vão para `"canary"` e `20..99` vão para `"stable"`.

## ✅ Resultado esperado
```text
Bucket 5 (20%): canary
Bucket 25 (20%): stable
Decisao (erro 0.5% <= 1%): PROMOVER
Decisao (erro 2.4% > 1%): ABORTAR_ROLLOUT
```
