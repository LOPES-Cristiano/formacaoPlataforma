# Exercício 60 — Desafio Final Avançado: Mini-Relatório Financeiro

## 🎯 Objetivo
Consolidar Java moderno (Records, Streams, Grouping, LocalDate, Switch e Text Blocks) em um relatório financeiro mensal.

## 📝 O que fazer
Abra o arquivo `Exercicio60.java` e complete os `// TODO:`:
- Crie um `record Lancamento(LocalDate data, String descricao, String categoria, TipoLancamento tipo, double valor)` e um `enum TipoLancamento { RECEITA, DESPESA }`.
- Calcule o total de receitas, o total de despesas, o saldo líquido e o total de despesas agrupado por categoria.
- Identifique a maior despesa usando `Stream.max` + `Optional` e imprima o relatório completo usando Text Block.

## ✅ Resultado esperado
```text
=== RELATÓRIO FINANCEIRO ===
Receitas: R$ 8500.00
Despesas: R$ 3420.00
Saldo Líquido: R$ 5080.00
Despesas por categoria:
- Moradia: R$ 2200.00
- Alimentação: R$ 920.00
- Transporte: R$ 300.00
Maior despesa: Aluguel (R$ 2200.00)
```
