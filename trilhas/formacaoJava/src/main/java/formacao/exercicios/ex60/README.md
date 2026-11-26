# Exercício 60 — Desafio de Laços — Simulador de Financiamento e Extrato Mensal

## 🎯 Objetivo
Integrar laços, acumuladores financeiros e formatação tabular em um simulador completo de financiamento pelo Sistema de Amortização Constante (SAC).

## 📖 Conceito (Aprenda antes de codar)
Para fechar o Módulo 5 com chave de ouro, vamos construir um motor real do mercado financeiro: a tabela de evolução de um financiamento pelo **Sistema SAC (Amortização Constante)**, amplamente utilizado em financiamentos imobiliários e empresariais no Brasil.

No SAC, a dívida principal (`valorFinanciado`) é dividida em cotas iguais de **amortização** (`amortizacao = valorFinanciado / meses`). A cada mês:
1. Os **juros do mês** são calculados sobre o `saldoDevedor` atual (`jurosMes = saldoDevedor * taxaMensal`).
2. A **parcela do mês** é a soma `amortizacao + jurosMes`.
3. O `saldoDevedor` cai exatamente o valor da `amortizacao` (`saldoDevedor -= amortizacao`).

```java
// Como o saldo devedor cai todo mês, os juros (e a parcela!) diminuem mês a mês:
double amortizacao = valorFinanciado / meses;
for (int mes = 1; mes <= meses; mes++) {
    double jurosMes = saldoDevedor * taxaMensal;
    double parcela = amortizacao + jurosMes;
    saldoDevedor -= amortizacao;
    // Acumula totais e imprime linha do extrato...
}
```

Esse algoritmo combina tudo o que vimos no módulo: repetição controlada (`for`), estado recorrente (`saldoDevedor`), acumuladores (`totalPago` e `totalJuros`) e saída formatada com `Locale.US`.

## 📝 O que fazer
1. Utilize os parâmetros `double valorFinanciado = 12000.00`, `int meses = 4` e `double taxaMensal = 0.015` (1,5% ao mês).
2. Calcule `double amortizacao = valorFinanciado / meses`, inicialize `saldoDevedor = valorFinanciado`, `totalPago = 0.0` e `totalJuros = 0.0`, e imprima o cabeçalho `"=== Extrato Financiamento SAC ==="`.
3. Em um laço `for` de `mes = 1` até `meses`, calcule `jurosMes`, `parcela`, subtraia `amortizacao` do `saldoDevedor` (usando `Math.max(0.0, saldoDevedor)` por segurança contra resíduos decimais), acumule `totalJuros` e `totalPago`, e imprima cada mês com `Locale.US` no formato: `"Mes %d | Parcela: R$ %.2f | Amortizacao: R$ %.2f | Juros: R$ %.2f | Saldo: R$ %.2f%n"`.
4. Ao final do laço, imprima o rodapé com `Locale.US`: `"Total pago: R$ %.2f | Total em juros: R$ %.2f%n"`.

## 💡 Dica
Repare a ordem exata dentro do laço: os juros do mês `m` devem ser calculados **antes** de abater a amortização daquele mês no `saldoDevedor`! Se você abater primeiro, cobrará juros a menos já na primeira parcela.

## ✅ Resultado esperado
```text
=== Extrato Financiamento SAC ===
Mes 1 | Parcela: R$ 3180.00 | Amortizacao: R$ 3000.00 | Juros: R$ 180.00 | Saldo: R$ 9000.00
Mes 2 | Parcela: R$ 3135.00 | Amortizacao: R$ 3000.00 | Juros: R$ 135.00 | Saldo: R$ 6000.00
Mes 3 | Parcela: R$ 3090.00 | Amortizacao: R$ 3000.00 | Juros: R$ 90.00 | Saldo: R$ 3000.00
Mes 4 | Parcela: R$ 3045.00 | Amortizacao: R$ 3000.00 | Juros: R$ 45.00 | Saldo: R$ 0.00
Total pago: R$ 12450.00 | Total em juros: R$ 450.00
```
