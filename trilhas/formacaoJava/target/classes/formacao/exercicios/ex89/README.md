# Exercício 89 — Projeto Integrador 3 — Motor de Conciliação Financeira

## 🎯 Objetivo
Cruzar duas fontes de dados transacionais (Sistema Interno vs Extrato Bancário) com `Map`, `Set` e `BigDecimal` para identificar conciliações perfeitas, divergências de valor, pendências e lançamentos órfãos.

## 📖 Conceito (Aprenda antes de codar)
Em qualquer fintech, marketplace ou setor financeiro, todo fim de dia exige rodar um **Motor de Conciliação Financeira**: comparar o que o **Sistema Interno** acredita que vendeu com o que realmente caiu no **Extrato Bancário / Adquirente**!

Se tentássemos cruzar 50.000 vendas internas contra 50.000 linhas de extrato usando `for` dentro de `for` em duas listas, faríamos **2,5 bilhões de comparações** ($O(n^2)$)! Indexando ambas as listas em `Map<String, BigDecimal>` (`LinkedHashMap`), fazemos toda a conciliação em **tempo linear $O(n)$**:
1. **Conciliadas (OK)**: ID existe nos dois mapas e `valorInterno.compareTo(valorBanco) == 0`.
2. **Divergência de valor**: ID existe nos dois mapas, mas `compareTo != 0` (ex: taxa descontada indevidamente!).
3. **Pendentes no banco**: ID existe no mapa interno, mas `!mapaBanco.containsKey(id)`.
4. **Órfãs no extrato**: ID existe no mapa do banco, mas `!mapaInterno.containsKey(id)`.

## 📝 O que fazer
1. Utilize as listas `lancamentosInternos` e `lancamentosBanco` já fornecidas em `Exercicio89`.
2. Indexe cada lista em seu próprio `Map<String, BigDecimal>` (`LinkedHashMap` para manter a ordem das transações).
3. Percorra o mapa interno classificando cada ID em `conciliadas`, `divergentes` (no formato `"ID (Interno: R$ X vs Banco: R$ Y)"`) ou `pendentesNoBanco`.
4. Percorra o mapa do banco identificando IDs que não existem no mapa interno (`orfasNoExtrato`) e imprima o relatório de 5 linhas.

## 💡 Dica
Reforçando a regra de ouro do `BigDecimal`: compare os valores com `valorInterno.compareTo(valorBanco) == 0` para garantir igualdade matemática exata!

## ✅ Resultado esperado
```text
=== Relatorio de Conciliacao ===
Conciliadas (OK): [TX-100, TX-103]
Divergencia de valor: [TX-101 (Interno: R$ 89.90 vs Banco: R$ 84.90)]
Pendentes no banco (so no interno): [TX-102]
Orfas no extrato (so no banco): [TX-999]
```
