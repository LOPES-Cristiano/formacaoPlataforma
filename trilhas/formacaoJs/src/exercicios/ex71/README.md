# Exercício 71 — Encadeamento Declarativo (*Method Chaining*) em Coleções de Objetos

## 🎯 Objetivo
Compor etapas de filtragem, cálculo de valor líquido e ordenação decrescente em um pipeline declarativo legível.

## 📖 Conceito (Aprenda antes de codar)
Como métodos imutáveis de array (`.filter()`, `.map()`, `.toSorted()`, `.slice()`) devolvem sempre um **novo array**, podemos encadear uma chamada diretamente no retorno da anterior (*method chaining*). Cada linha do pipeline expressa **o quê** acontece naquela etapa de negócio, lendo-se de cima para baixo como uma consulta SQL ou receita de transformação.

A boa prática em pipelines encadeados é filtrar os dados inválidos **primeiro** (reduzindo o volume de elementos antes de calcular ou ordenar), realizar cálculos numéricos mantendo tipos puros (`number`) nas etapas intermediárias e deixar a formatação em string apenas para a apresentação final!

```js
const topVendedores = vendedores
  .filter((v) => v.ativo && v.vendas > 0)
  .map((v) => ({ nome: v.nome, bonus: v.vendas * 0.05 }))
  .toSorted((a, b) => b.bonus - a.bonus);
```

## 📝 O que fazer
1. Encadeie sobre `transacoes`: 1) `.filter()` mantendo apenas transações com `status === "APROVADA"` **e** `valorBruto >= 100`; 2) `.map()` transformando cada item em `{ cliente: t.cliente.toUpperCase(), liquido: t.valorBruto * (1 - t.taxa) }`; 3) `.toSorted()` ordenando do maior `liquido` para o menor.
2. Guarde o resultado do encadeamento em `rankingLiquido`.
3. Percorra `rankingLiquido` imprimindo `#<posicao> <CLIENTE> -> R$ <liquido.toFixed(2)>`.
4. Calcule a soma de `liquido` de `rankingLiquido` com `.reduce()` e imprima `Receita liquida qualificada: R$ X.XX`.

## 💡 Dica
Não converta `liquido` para string (`.toFixed(2)`) dentro do `.map()` antes do `.toSorted()`! Se `liquido` virar string cedo demais, você precisaria convertê-lo de volta para número na ordenação e no `.reduce()`. Formate para texto apenas na saída!

## ✅ Resultado esperado
```text
#1 STUDIO DELTA -> R$ 1455.00
#2 EMPRESA ALFA -> R$ 950.00
#3 TECH EPSILON -> R$ 570.00
Receita liquida qualificada: R$ 2975.00
```
