# Exercício 84 — Streams API II — Reduções, Estatísticas e `Collectors.groupingBy`

## 🎯 Objetivo
Extrair métricas consolidadas (`DoubleSummaryStatistics`) e agrupar somatórios por categoria em uma única passagem usando `Collectors.groupingBy` e `summingDouble`.

## 📖 Conceito (Aprenda antes de codar)
Além de filtrar e transformar listas, a Streams API brilha em **análise de dados e relatórios gerenciais**! Duas ferramentas economizam dezenas de linhas de código imperativo:

1. **`mapToDouble(...).summaryStatistics()`**: converte o fluxo para um `DoubleStream` primitivo (sem custo de *autoboxing*!) e calcula **de uma só vez** quantidade (`getCount()`), soma (`getSum()`), média (`getAverage()`), mínimo (`getMin()`) e máximo (`getMax()`)!
2. **`Collectors.groupingBy` com coletor *downstream***: lembra do agrupamento manual que fizemos no Exercício 72? Com Streams, podemos agrupar por região **e já somar os valores de cada grupo** diretamente em um `LinkedHashMap`!

```java
DoubleSummaryStatistics stats = vendas.stream()
    .mapToDouble(VendaRegional::valor)
    .summaryStatistics();

Map<String, Double> totalPorRegiao = vendas.stream().collect(
    Collectors.groupingBy(
        VendaRegional::regiao,
        LinkedHashMap::new,
        Collectors.summingDouble(VendaRegional::valor)
    )
);
```

## 📝 O que fazer
1. Utilize a lista de 6 `VendaRegional` fornecida em `Exercicio84`.
2. Extraia `DoubleSummaryStatistics stats` via `vendas.stream().mapToDouble(VendaRegional::valor).summaryStatistics()` e imprima a linha de resumo geral com `Locale.US`.
3. Agrupe o faturamento por região preservando a ordem de aparição com `Collectors.groupingBy(VendaRegional::regiao, LinkedHashMap::new, Collectors.summingDouble(VendaRegional::valor))`.
4. Percorra o mapa gerado imprimindo cada região com `Locale.US` no formato `"Regiao %s -> R$ %.2f%n"`.

## 💡 Dica
Passar `LinkedHashMap::new` como segundo argumento do `groupingBy` é um truque profissional valioso: sem ele, o `groupingBy` padrão usa `HashMap` e entrega as chaves em ordem imprevisível!

## ✅ Resultado esperado
```text
Vendas: 6 | Soma: R$ 9900.00 | Media: R$ 1650.00 | Menor: R$ 800.00 | Maior: R$ 3000.00
Regiao Sul -> R$ 2000.00
Regiao Sudeste -> R$ 5500.00
Regiao Nordeste -> R$ 2400.00
```
