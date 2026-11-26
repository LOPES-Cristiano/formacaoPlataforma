# Exercício 58 — Desafio de Laços — Conciliador de Parcelas e Inadimplência

## 🎯 Objetivo
Integrar filtragem com `continue`, múltiplos acumuladores, contadores e cálculo financeiro condicional em um conciliador de cobrança completo.

## 📖 Conceito (Aprenda antes de codar)
Em rotinas de conciliação financeira (boletos, cartões ou contratos recorrentes), um único laço bem estruturado classifica cada título segundo seu ciclo de vida, descarta registros cancelados e aplica encargos apenas sobre parcelas vencidas.

Separar claramente os acumuladores (`totalRecebido`, `totalEmAberto`, `totalEncargos`) e o contador (`qtdInadimplentes`) permite auditar o lote em uma única passagem $O(N)$ pelos registros, produzindo tanto o extrato analítico (linha a linha das parcelas em aberto) quanto o fechamento contábil ao final.

```js
// Regra clássica de cobrança simples:
// Multa fixa de 2% sobre o principal + juros de mora de 0,1% ao dia
const multa = valorOriginal * 0.02;
const juros = valorOriginal * 0.001 * diasAtraso;
const valorCorrigido = valorOriginal + multa + juros;
```

## 📝 O que fazer
1. Percorra o array `parcelas` ignorando imediatamente qualquer parcela com `status === "CANCELADA"` usando `continue`.
2. Se `status === "PAGA"`, some seu `valor` em `totalRecebido`.
3. Se `status === "ABERTA"`: quando `diasAtraso === 0`, o valor corrigido é o próprio `valor` e você deve imprimir `Parcela #N: EM DIA -> R$ X.XX`; quando `diasAtraso > 0`, incremente `qtdInadimplentes`, aplique **multa de 2%** (`valor * 0.02`) + **juros de 0,1% ao dia** (`valor * 0.001 * diasAtraso`), acumule `multa + juros` em `totalEncargos` e imprima `Parcela #N: ATRASADA (Dd) -> R$ X.XX`. Em ambos os casos de parcela aberta, some o valor corrigido em `totalEmAberto`.
4. Ao final do laço, imprima a linha separadora `--- Resumo da Conciliacao ---` seguida das 4 métricas consolidadas exatamente como no resultado esperado.

## 💡 Dica
Calcule `encargos = p.valor * 0.02 + p.valor * 0.001 * p.diasAtraso` somente quando `p.diasAtraso > 0`! Uma parcela aberta com `0` dias de atraso ainda não venceu, portanto não pode receber os 2% de multa fixa.

## ✅ Resultado esperado
```text
Parcela #2: ATRASADA (5d) -> R$ 512.50
Parcela #4: ATRASADA (12d) -> R$ 825.60
Parcela #5: EM DIA -> R$ 800.00
--- Resumo da Conciliacao ---
Recebido: R$ 500.00
Em aberto (corrigido): R$ 2138.10
Total de encargos: R$ 38.10
Parcelas inadimplentes: 2
```
