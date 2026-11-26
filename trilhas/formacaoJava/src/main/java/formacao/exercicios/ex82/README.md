# Exercício 82 — Lambdas e Interfaces Funcionais (`Predicate`, `Function`, `Consumer`)

## 🎯 Objetivo
Compreender o funcionamento real das expressões Lambda através das três principais interfaces funcionais do pacote `java.util.function` e seus métodos de composição.

## 📖 Conceito (Aprenda antes de codar)
Nos exercícios anteriores você já teve um gostinho de `log -> log.startsWith("ERRO:")`. Mas o que é o operador seta `->` (*Lambda*) por baixo dos panos? Não é mágica: é uma forma concisa de implementar uma **Interface Funcional** — qualquer interface (como as do Módulo 4!) que possua **exatamente um método abstrato** (`@FunctionalInterface`).

O pacote `java.util.function` traz três interfaces funcionais que sustentam toda a programação funcional e a API de Streams no Java:
- **`Predicate<T>` (`boolean test(T t)`)**: recebe um objeto e devolve `true` ou `false`. Pode ser combinada com `.and(...)`, `.or(...)` e `.negate()`!
- **`Function<T, R>` (`R apply(T t)`)**: recebe um valor do tipo `T` e o transforma em outro valor do tipo `R`. Pode ser encadeada como linha de montagem com `.andThen(...)`!
- **`Consumer<T>` (`void accept(T t)`)**: recebe um valor e executa uma ação final (como imprimir no console ou salvar auditoria) sem retornar nada.

```java
Predicate<Integer> par = n -> n % 2 == 0;
Predicate<Integer> positivo = n -> n > 0;
Predicate<Integer> valido = par.and(positivo); // Composição limpa!

Function<Integer, Integer> dobrar = n -> n * 2;
Function<Integer, String> rotular = dobrar.andThen(v -> "Valor: " + v);
```

## 📝 O que fazer
1. Utilize a lista `List<Double> salarios = List.of(2500.0, 4200.0, 6800.0, 3100.0, 9500.0)`.
2. Crie dois `Predicate<Double>`: `ehSenior` (`s >= 4000.0`) e `abaixoTeto` (`s <= 8000.0`), combinando-os em `Predicate<Double> elegivelBonus = ehSenior.and(abaixoTeto)`.
3. Crie `Function<Double, Double> aplicarBonus10 = s -> s * 1.10` e `Function<Double, String> formatarMoeda = s -> String.format(Locale.US, "R$ %.2f", s)`, compondo-as em `Function<Double, String> calcularEFormatar = aplicarBonus10.andThen(formatarMoeda)`.
4. Crie `Consumer<String> exibir = texto -> System.out.println("Elegivel com bonus: " + texto)`.
5. Percorra `salarios`: para cada salário em que `elegivelBonus.test(s)` for verdadeiro, acione `exibir.accept(calcularEFormatar.apply(s))` e conte quantos passaram no filtro composto.

## 💡 Dica
Quando uma Lambda possui apenas uma expressão e um único parâmetro, você não precisa escrever o tipo do parâmetro, nem parênteses em volta dele, nem `return` ou `{}` (`s -> s * 1.10`)!

## ✅ Resultado esperado
```text
Elegivel com bonus: R$ 4620.00
Elegivel com bonus: R$ 7480.00
Total de salarios aprovados no filtro composto: 2
```
