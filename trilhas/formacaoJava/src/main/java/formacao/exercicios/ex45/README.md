# Exercício 45 — Sobrescrevendo toString(), equals() e hashCode()

## 🎯 Objetivo
Entender o contrato herdado de `java.lang.Object` e sobrescrever `toString()`, `equals()` e `hashCode()` para dar identidade de negócio e representação legível às suas classes.

## 📖 Conceito (Aprenda antes de codar)
Toda classe que você cria em Java herda silenciosamente da classe-mãe universal **`java.lang.Object`**! É por isso que qualquer objeto recém-criado já possui os métodos `.toString()`, `.equals()` e `.hashCode()` — porém com implementações genéricas bem limitadas:
1. O `toString()` padrão de `Object` imprime `NomeDaClasse@hexadecimal` (ex.: `Cupom@2f92e0f4`), inútil em logs!
2. O `equals()` padrão de `Object` faz internamente apenas `return (this == obj);`! Ou seja, se você criar **dois** objetos `new Cupom("PROMO10")` e não sobrescrever `equals`, `cupomA.equals(cupomB)` dará **`false`** porque herdou a comparação de endereço de memória!

Quando sobrescrevemos `@Override public boolean equals(Object o)` para comparar a chave de negócio (ex.: mesmo código de cupom), existe uma **lei inquebrável no Java**: **sempre sobrescreva `hashCode()` junto usando os mesmos campos (`Objects.hash(codigo)`)**! Estruturas rápidas como `HashSet` e `HashMap` usam o `hashCode()` para achar o "balde" de memória do objeto; se dois objetos forem `equals == true` mas tiverem `hashCode` diferentes, coleções baseadas em hash perdem seus objetos!

```java
import java.util.Objects;

class Moeda {
    private final String sigla;

    Moeda(String sigla) { this.sigla = sigla.toUpperCase(); }

    @Override
    public String toString() { return "Moeda[" + sigla + "]"; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Moeda outra)) return false; // Pattern matching moderno!
        return Objects.equals(this.sigla, outra.sigla);
    }

    @Override
    public int hashCode() { return Objects.hash(sigla); }
}
```

## 📝 O que fazer
1. Crie `class CupomDesconto` com `private final String codigo` (normalizado com `.trim().toUpperCase()` no construtor) e `private final int percentual`.
2. Sobrescreva `@Override public String toString()` retornando `"Cupom[" + codigo + " - " + percentual + "%]"`.
3. Sobrescreva `@Override public boolean equals(Object o)` e `@Override public int hashCode()` baseando a igualdade de negócio exclusivamente no atributo `codigo`.
4. No `main`, instancie `c1 = new CupomDesconto("java25", 15)` e `c2 = new CupomDesconto("JAVA25", 15)`, imprimindo `c1`, `c1 == c2`, `c1.equals(c2)` e se `c1.hashCode() == c2.hashCode()`.

## 💡 Dica
No Java moderno (Java 16+ / Java 25), `if (!(o instanceof CupomDesconto outro)) return false;` já faz a checagem de tipo (incluindo proteção contra `null`, pois `null instanceof X` é sempre `false`!) e já declara a variável tipada `outro` de uma só vez!

## ✅ Resultado esperado
```text
Representacao: Cupom[JAVA25 - 15%]
Mesmo endereco (==)? false
Mesmo cupom (.equals)? true
HashCodes compativeis? true
```
