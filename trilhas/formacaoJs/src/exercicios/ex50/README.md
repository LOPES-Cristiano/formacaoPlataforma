# Exercício 50 — Contadores e Acumuladores Numéricos

## 🎯 Objetivo
Consolidar métricas financeiras percorrendo uma lista numérica com variáveis acumuladoras, contadoras e rastreadoras de extremo.

## 📖 Conceito (Aprenda antes de codar)
Em processamento de dados, quase todo relatório nasce da combinação de três padrões dentro de um laço: **acumulador**, **contador** e **rastreador de extremo** (maior ou menor valor). Todos os três dependem de variáveis declaradas **fora** do laço para preservar a memória entre uma iteração e a seguinte.

Um **acumulador** soma quantidades variáveis a cada passo (`soma += valorAtual`), enquanto um **contador** incrementa uma unidade sempre que uma condição específica é atendida (`if (valorAtual > meta) contador++`). Já o **rastreador de maior valor** começa inicializado com o primeiro elemento da coleção (`lista[0]`) e só é substituído quando encontramos um número superior.

```js
const temperaturas = [22, 31, 28, 34, 19];
let soma = 0;
let diasQuentes = 0;
let pico = temperaturas[0];

for (let i = 0; i < temperaturas.length; i++) {
  const atual = temperaturas[i];
  soma += atual;
  if (atual > 30) diasQuentes++;
  if (atual > pico) pico = atual;
}
console.log(soma / temperaturas.length, diasQuentes, pico);
```

## 📝 O que fazer
1. Mantenha o array `vendas` fornecido no arquivo inicial (`[120, 45, 310, 85, 250, 30]`).
2. Antes do laço, crie as variáveis `somaTotal = 0`, `vendasAcimaDeCem = 0` e `maiorVenda = vendas[0]`.
3. Percorra `vendas` acumulando a soma total, contando quantas vendas são estritamente maiores que `100` (`> 100`) e atualizando `maiorVenda` sempre que encontrar um valor maior.
4. Calcule `ticketMedio = somaTotal / vendas.length` e imprima as 4 linhas exatamente no formato esperado usando `.toFixed(2)` para os valores monetários.

## 💡 Dica
Nunca declare o acumulador (`let somaTotal = 0`) *dentro* do bloco `{ ... }` do laço, senão ele será zerado a cada volta! Além disso, inicializar `maiorVenda` com `vendas[0]` é mais seguro do que usar `0` (que falharia se todos os números analisados fossem negativos).

## ✅ Resultado esperado
```text
Total vendido: R$ 840.00
Ticket medio: R$ 140.00
Vendas acima de R$ 100: 3
Maior venda: R$ 310.00
```
