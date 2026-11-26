# Exercício 20 — Pegadinha #5 (Caça-Bug) — O Famoso Integer Cache (-128 a 127: 100 == 100 vs 128 == 128)

## 🎯 Objetivo
Entender o funcionamento interno do `IntegerCache` da JVM (`-128` a `127`) e corrigir o bug traiçoeiro em que `==` funciona nos testes pequenos e falha a partir de `128`.

## 📖 Conceito (Aprenda antes de codar)
Imagine esta cena real: um desenvolvedor compara dois IDs `Integer` usando `==`. Nos testes unitários com os IDs `1`, `50` e `100`, tudo passa com `true`! O código sobe para produção na sexta-feira e funciona perfeitamente até o pedido número `127`. No pedido **`128`**, o sistema começa a rejeitar todos os pagamentos dizendo que `128` é diferente de `128`! Bruxaria? Não — é o famoso **`IntegerCache`** especificado na própria *Java Language Specification*!

Como números inteiros pequenos aparecem milhões de vezes em qualquer programa, a JVM mantém na memória um **cache interno pré-alocado** para `Integer.valueOf(n)` (usado pelo autoboxing) cobrindo obrigatoriamente a faixa de **`-128` até `127`** (o mesmo vale para `Byte`, `Short`, `Long` e `Character` até `127`).
- Quando você faz `Integer a = 100; Integer b = 100;`, ambos apontam para o **mesmo objeto reaproveitado do cache**, então `a == b` dá `true` por coincidência de endereço!
- Quando você faz `Integer x = 128; Integer y = 128;`, `128` está **fora do cache (`> 127`)**! A JVM aloca dois objetos novos separados na Heap, e `x == y` passa a dar **`false`**!

```java
public class MisterioDoCache {
    public static void main(String[] args) {
        Integer dentroDoCache1 = 127;
        Integer dentroDoCache2 = 127;
        System.out.println(dentroDoCache1 == dentroDoCache2); // true (mesmo objeto do cache!)

        Integer foraDoCache1 = 128;
        Integer foraDoCache2 = 128;
        System.out.println(foraDoCache1 == foraDoCache2);     // false (dois objetos diferentes!)
        System.out.println(foraDoCache1.equals(foraDoCache2));// true (comparacao correta!)
    }
}
```

## 📝 O que fazer
1. Analise o código inicial de `Exercicio20.java`: Ana bateu a meta `100` e ganhou bônus (`true`), mas Bruno bateu a meta `128` e foi injustamente reprovado (`false`) por culpa do `==` em `Integer`!
2. Substitua as duas comparações `==` entre objetos `Integer` por `Objects.equals(..., ...)` (ou `.equals(...)`).
3. Verifique que agora tanto Ana (`100`) quanto Bruno (`128`) têm suas metas reconhecidas como `true`.

## 💡 Dica
Essa é provavelmente a pergunta mais famosa de entrevistas técnicas de Java no mundo inteiro! Nunca confie no fato de `a == b` ter dado `true` com números pequenos em `Integer` ou `Long` — use sempre `.equals()` ou `Objects.equals()`.

## ✅ Resultado esperado
```text
Ana bateu a meta (100)? true
Bruno bateu a meta (128)? true
```
