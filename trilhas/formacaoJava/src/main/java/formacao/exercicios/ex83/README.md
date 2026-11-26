# Exercício 83 — Streams API I — `filter`, `map`, `sorted` e `toList()`

## 🎯 Objetivo
Construir pipelines declarativos de transformação de dados com a Streams API (`filter`, `sorted`, `map` e `toList()`), preservando a imutabilidade da coleção original.

## 📖 Conceito (Aprenda antes de codar)
Com `for` tradicional (estilo **imperativo**), você diz ao Java passo a passo *como* criar listas temporárias, testar `if`, converter tipos e ordenar. Com a **Streams API** (estilo **declarativo**), você descreve *o que* deseja como uma esteira industrial de processamento de dados!

Todo pipeline de Stream possui 3 estágios:
1. **Fonte**: `pedidos.stream()` abre o fluxo de leitura **sem alterar a lista original**.
2. **Operações Intermediárias (preguiçosas / *lazy*)**: `filter(Predicate)` retém quem cumpre a regra; `sorted(Comparator)` ordena o fluxo; `map(Function)` transforma cada elemento em outro tipo (ex: de `Pedido` para `String`).
3. **Operação Terminal**: dispara a execução e fecha o fluxo. No Java 16+ / **Java 25**, usamos direto **`.toList()`** (muito mais limpo que o antigo `.collect(Collectors.toList())` e já retornando uma lista imutável!).

```java
List<String> aprovados = pedidos.stream()
    .filter(Pedido::pago)
    .sorted(Comparator.comparingDouble(Pedido::valor).reversed())
    .map(p -> p.cliente().toUpperCase())
    .toList();
```

## 📝 O que fazer
1. Utilize a lista de 5 `PedidoStream` já declarada em `Exercicio83`.
2. Abra `pedidos.stream()` e monte um único pipeline fluente que: 1) filtre apenas pedidos pagos (`PedidoStream::pago`) com `valor >= 150.0`; 2) ordene pelo maior `valor` decrescente; 3) transforme (`.map`) cada pedido na String `String.format(Locale.US, "%s (R$ %.2f)", p.cliente().toUpperCase(), p.valor())`; e 4) finalize com `.toList()`.
3. Imprima a lista resultante de destaques e o tamanho da lista `pedidos` original (comprovando que o Stream não alterou a fonte!).

## 💡 Dica
Coloque sempre os `.filter(...)` **antes** de `.sorted(...)` e `.map(...)`: filtrar cedo reduz a quantidade de elementos que precisarão ser ordenados e transformados nas etapas seguintes!

## ✅ Resultado esperado
```text
Destaques pagos (>= R$ 150): [DIEGO (R$ 510.00), ANA (R$ 350.00), ELENA (R$ 190.00)]
Quantidade na lista original (intacta): 5
```
