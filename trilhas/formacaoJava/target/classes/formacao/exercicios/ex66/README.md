# Exercício 66 — Pegadinha #12 (Caça-Bug) — `new ArrayList<>()` Mutável vs `List.of()` Imutável (`UnsupportedOperationException`)

## 🎯 Objetivo
Entender a diferença crítica em tempo de execução entre fábricas imutáveis (`List.of`) e coleções mutáveis (`new ArrayList<>(List.of(...))`), eliminando `UnsupportedOperationException`.

## 📖 Conceito (Aprenda antes de codar)
Bem-vindo à **Pegadinha #12**! Desde o Java 9, o método fábrica `List.of("A", "B", "C")` virou o queridinho dos desenvolvedores para criar listas rápidas em uma linha. O problema surge quando alguém tenta chamar `.add()`, `.remove()`, `.set()` ou `.sort()` nessa lista!

Embora `List.of(...)` retorne o tipo `List<T>` (que possui os métodos `add` e `remove` na interface, passando liso pela compilação!), o objeto concreto retornado por `List.of` é **estritamente imutável**. Qualquer tentativa de modificação explode em tempo de execução com **`UnsupportedOperationException`**! (Nota: `Arrays.asList(...)` também tem armadilha parecida: permite `set` e `sort`, mas tem tamanho fixo e explode em `add` e `remove`!).

```java
// IMUTÁVEL: ótimo para constantes e retornos somente-leitura
List<String> fixa = List.of("B", "A");
// fixa.add("C"); // -> Lança UnsupportedOperationException!

// MUTÁVEL JÁ PREENCHIDA: passe o List.of para o construtor do ArrayList!
List<String> editavel = new ArrayList<>(List.of("B", "A"));
editavel.add("C");
editavel.sort(null); // [A, B, C] -> Funciona perfeitamente!
```

## 📝 O que fazer
1. Analise `Exercicio66.java`: a lista `filaDeploy` foi criada com `List.of(...)` puro, fazendo com que as operações de remoção, adição e ordenação lancem `UnsupportedOperationException`.
2. Corrija a declaração envolvendo `List.of(...)` dentro de `new ArrayList<>(...)` para obter uma cópia mutável.
3. Guarde e imprima `"Servicos iniciais: " + iniciais` antes das alterações, depois descomente/execute a remoção de `"legacy-monolith"`, a adição de `"notification-worker"` e a ordenação alfabética (`filaDeploy.sort(null)` ou `Collections.sort(filaDeploy)`).
4. Imprima a lista atualizada/ordenada e se ela ainda contém `"legacy-monolith"`.

## 💡 Dica
Outro detalhe importante de `List.of(...)`: além de imutável, ela rejeita `null` imediatamente com `NullPointerException`, enquanto `ArrayList` aceita elementos `null`.

## ✅ Resultado esperado
```text
Servicos iniciais: 3
Lista atualizada e ordenada: [auth-service, notification-worker, payment-api]
Contem legacy-monolith? false
```
