# Exercício 72 — Agrupando Objetos em `Map<String, List<Produto>>`

## 🎯 Objetivo
Agrupar uma lista plana de objetos em categorias utilizando `Map<String, List<ItemEstoque>>` e o método idiomático `computeIfAbsent`.

## 📖 Conceito (Aprenda antes de codar)
Imagine receber uma lista com 500 itens misturados e precisar montar um relatório separado por categoria (`"Hardware"`, `"Software"`, `"Escritorio"`), com a lista de produtos e o subtotal financeiro de cada grupo. A estrutura perfeita para representar "um-para-muitos" em memória é um **`Map<String, List<ItemEstoque>>`**!

Antigamente, agrupar exigia verificar manualmente se a lista daquela categoria já havia sido criada no mapa:
```java
// Jeito verboso clássico:
if (!porCategoria.containsKey(cat)) {
    porCategoria.put(cat, new ArrayList<>());
}
porCategoria.get(cat).add(item);

// Jeito moderno e fluente (Java 8+ / Java 25): computeIfAbsent!
porCategoria.computeIfAbsent(cat, k -> new ArrayList<>()).add(item);
```

O método **`computeIfAbsent(chave, funcaoCriadora)`** faz exatamente o trabalho pesado: se a `chave` ainda não existe no mapa, ele cria a `new ArrayList<>()`, guarda no mapa e já retorna essa lista para você encadear `.add(item)` na hora!

## 📝 O que fazer
1. Utilize a lista de 5 `ItemEstoque` fornecida em `Exercicio72`.
2. Agrupe todos os itens em um `Map<String, List<ItemEstoque>> porCategoria = new LinkedHashMap<>()` usando `computeIfAbsent`.
3. Percorra `porCategoria.entrySet()`: para cada categoria, some os preços da sua `List<ItemEstoque>` interna e imprima com `Locale.US` no formato: `"Categoria: %s | Itens: %d | Subtotal: R$ %.2f%n"`.

## 💡 Dica
Usar `LinkedHashMap` no agrupamento garante que as categorias apareçam no relatório na exata ordem em que surgiram na lista original (`Hardware`, `Software`, `Escritorio`).

## ✅ Resultado esperado
```text
Categoria: Hardware | Itens: 2 | Subtotal: R$ 4950.00
Categoria: Software | Itens: 2 | Subtotal: R$ 850.00
Categoria: Escritorio | Itens: 1 | Subtotal: R$ 1200.00
```
