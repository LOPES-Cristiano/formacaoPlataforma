# Exercício 14 — Pegadinha #3 (Caça-Bug) — Imprecisão do double (0.1 + 0.2) e Introdução ao BigDecimal

## 🎯 Objetivo
Compreender por que `0.1 + 0.2` em `double` resulta em `0.30000000000000004` e corrigir cálculos monetários usando `BigDecimal` com construtor `String`.

## 📖 Conceito (Aprenda antes de codar)
Rode `System.out.println(0.1 + 0.2);` em Java (ou Python, JS, C++) e você verá na tela um assustador **`0.30000000000000004`** — e pior: `(0.1 + 0.2) == 0.3` dará **`false`**! Isso não é defeito da JVM: é uma consequência matemática da base binária (IEEE 754). Na nossa base 10 humana, a fração `1 / 3` gera uma dízima periódica infinita (`0,333333...`). Na base 2 dos processadores, a fração aparentemente inocente `1 / 10` (`0.1`) também vira uma **dízima periódica binária infinita** (`0.0001100110011...`)! Como o `double` tem apenas 64 bits finitos, o último bit precisa ser arredondado, acumulando micro-erros de centavos que quebram conciliações bancárias.

Por essa razão, existe uma regra de ouro na engenharia de software: **JAMAIS use `float` ou `double` para dinheiro, tarifas fiscais ou saldo bancário!** No Java, valores monetários são modelados com a classe `java.math.BigDecimal`, que faz aritmética exata na **base 10** (guardando um inteiro de precisão arbitrária junto da escala de casas decimais).

Como `BigDecimal` é um objeto imutável e não um primitivo, não usamos `+` nem `==`: somamos com `valorA.add(valorB)` e verificamos equivalência numérica com `soma.compareTo(esperado) == 0`, inicializando sempre a partir de uma **`String`**:

```java
import java.math.BigDecimal;

public class CofreExato {
    public static void main(String[] args) {
        BigDecimal tarifaPix = new BigDecimal("0.15");
        BigDecimal iof = new BigDecimal("0.05");
        BigDecimal total = tarifaPix.add(iof); // Exatos 0.20 na base 10!

        boolean bateu = total.compareTo(new BigDecimal("0.20")) == 0;
        System.out.println("Total: " + total + " | Conferido: " + bateu);
    }
}
```

## 📝 O que fazer
1. Observe o código inicial de `Exercicio14.java`: somando `0.10` e `0.20` com `double`, a saída dá `0.30000000000000004` e a conferência falha (`false`).
2. Importe `java.math.BigDecimal` e substitua `parcela1`, `parcela2` e `esperado` por instâncias de `BigDecimal` criadas com `String`: `"0.10"`, `"0.20"` e `"0.30"`.
3. Calcule `BigDecimal soma = parcela1.add(parcela2);` e verifique a igualdade numérica com `boolean bateu = soma.compareTo(esperado) == 0;`.
4. Imprima `Soma exata: ` + `soma` e `Bateu com 0.30? ` + `bateu`.

## 💡 Dica
Sempre passe o valor entre aspas (`new BigDecimal("0.10")` ou `BigDecimal.valueOf(0.10)`), NUNCA passe um `double` direto no construtor (`new BigDecimal(0.1)`), pois o `double` já entra contaminado pela dízima binária! Veremos essa armadilha em detalhes mais adiante.

## ✅ Resultado esperado
```text
Soma exata: 0.30
Bateu com 0.30? true
```
