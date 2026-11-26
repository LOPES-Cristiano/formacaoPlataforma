# Exercício 18 — Pegadinha #4 (Caça-Bug) — Wrapper Nulo e o NullPointerException no Unboxing Invisível

## 🎯 Objetivo
Diagnosticar e corrigir um `NullPointerException` causado pelo desempacotamento invisível (*unboxing*) de um Wrapper `null` em expressões aritméticas.

## 📖 Conceito (Aprenda antes de codar)
Esta é uma das quedas em produção mais frequentes em APIs Java e Spring Boot! Imagine uma tabela de pedidos onde a coluna `desconto_cupom` é opcional (`NULL` no banco quando o cliente não usou cupom). No Java, ela chega como `Integer descontoCupom = null;`. Então alguém escreve uma linha que parece 100% inocente e compila sem nenhum aviso: `int precoFinal = precoBase - descontoCupom;`.

Assim que um pedido sem cupom passa por essa linha, a aplicação explode com **`NullPointerException: Cannot invoke "java.lang.Integer.intValue()" because "descontoCupom" is null`**! Como pode haver chamada de método numa simples subtração? Lembre-se da aula anterior: para subtrair um `Integer` de um `int`, o compilador injeta um **unboxing invisível** (`descontoCupom.intValue()`). Como `descontoCupom` aponta para `null`, chamar `.intValue()` sobre `null` derruba a thread na hora!

A regra de sobrevivência é clara: **jamais faça contas, comparações `>` / `<` ou atribua um Wrapper que pode ser `null` diretamente a um primitivo sem antes definir um valor padrão seguro** (usando `if`, ternário ou `Objects.requireNonNullElse`):

```java
import java.util.Objects;

public class FreteSeguro {
    public static void main(String[] args) {
        int freteBase = 25;
        Integer taxaExtra = null; // Veio nulo da integracao externa!

        // Desempacotamento protegido: se for null, assume 0 antes de ir para 'int'
        int extraSeguro = Objects.requireNonNullElse(taxaExtra, 0);
        int total = freteBase + extraSeguro;

        System.out.println("Total seguro: " + total);
    }
}
```

## 📝 O que fazer
1. Observe (ou execute) o código inicial de `Exercicio18.java`: a linha `int precoFinal = precoBase - descontoCupom;` lança `NullPointerException` porque `descontoCupom` é `null`!
2. Antes de calcular `precoFinal`, extraia um `int descontoSeguro` verificando se `descontoCupom != null` (ou usando `Objects.requireNonNullElse(descontoCupom, 0)`), assumindo `0` quando for nulo.
3. Calcule `int precoFinal = precoBase - descontoSeguro;` e imprima as duas linhas do resultado esperado.

## 💡 Dica
No Java 25, as mensagens de `NullPointerException` (*Helpful NPEs*) contam exatamente qual variável estava nula e qual método invisível (`Integer.intValue()`) falhou! Cuidado também com o operador ternário misturando primitivo e Wrapper: `condicao ? 0 : wrapperNulo` também força unboxing do `wrapperNulo`!

## ✅ Resultado esperado
```text
Desconto aplicado: 0
Preco final: 150
```
