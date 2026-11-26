# Exercício 19 — Identidade na Memória (==) vs Igualdade de Conteúdo (.equals())

## 🎯 Objetivo
Construir o modelo mental definitivo de Stack vs Heap diferenciando comparação de endereço físico (`==`) e comparação de valor interno (`.equals()`).

## 📖 Conceito (Aprenda antes de codar)
Para dominar Java de verdade, você precisa enxergar o que está na **Stack** e o que está na **Heap**:
- Quando declaramos **primitivos** (`int x = 500; int y = 500;`), o próprio número `500` mora dentro da gaveta da Stack. O operador `==` lê as duas gavetas e pergunta: *"Os bits guardados aqui são iguais?"* (`500 == 500` -> `true`).
- Quando declaramos **objetos ou Wrappers** (`Integer a = Integer.valueOf(500); Integer b = Integer.valueOf(500);`), o objeto fica lá na **Heap**, e a gaveta na Stack guarda apenas o **endereço de memória (referência/seta)** de onde o objeto está!

Consequência crucial: quando você usa `a == b` entre duas variáveis de objeto, o Java **NÃO olha o conteúdo dentro da Heap** — ele pergunta apenas: *"As duas variáveis apontam exatamente para o **mesmo objeto físico** na memória?"* Se `a` mora no endereço `@1040` e `b` mora no endereço `@2080`, `a == b` dá **`false`**, mesmo que ambos guardem `500` lá dentro!

Para abrir os dois objetos e comparar o **conteúdo** deles, usamos sempre o método **`.equals()`** (ou `Objects.equals(a, b)`, que ainda protege caso um dos lados seja `null`):

```java
import java.util.Objects;

public class ComparadorMemoria {
    public static void main(String[] args) {
        int prim1 = 1000;
        int prim2 = 1000;
        System.out.println("Primitivos (==): " + (prim1 == prim2)); // true (compara valor na Stack)

        Integer obj1 = Integer.valueOf(1000);
        Integer obj2 = Integer.valueOf(1000);
        System.out.println("Objetos (==): " + (obj1 == obj2));                 // false (enderecos diferentes!)
        System.out.println("Objetos (.equals): " + Objects.equals(obj1, obj2)); // true (mesmo conteudo!)
    }
}
```

## 📝 O que fazer
1. Compare dois `int` primitivos `primA = 500` e `primB = 500` usando `==` e imprima `Primitivos 500 == 500: true`.
2. Crie dois Wrappers `Integer wrapA = Integer.valueOf(500)` e `Integer wrapB = Integer.valueOf(500)` e mostre na saída o resultado de `wrapA == wrapB` (`false`) e de `wrapA.equals(wrapB)` (`true`).
3. Crie `Double taxaA = Double.valueOf(19.90)` e `Double taxaB = Double.valueOf(19.90)` e imprima a comparação de conteúdo usando `Objects.equals(taxaA, taxaB)`.

## 💡 Dica
Grave esta regra de ouro para toda a sua carreira Java: `==` compara **primitivos** (ou verifica se uma referência é `== null`); para todo o resto (`String`, `Integer`, `Long`, `Double`, `LocalDate`, seus próprios objetos), compare conteúdo com `.equals()` ou `Objects.equals(a, b)`!

## ✅ Resultado esperado
```text
Primitivos 500 == 500: true
Wrappers 500 == 500 (identidade): false
Wrappers 500 .equals (conteudo): true
Doubles iguais com Objects.equals: true
```
