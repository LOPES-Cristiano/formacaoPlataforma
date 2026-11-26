# Exercício 23 — Pegadinha #7 (Caça-Bug) — Armadilhas do BigDecimal (new BigDecimal(0.1) e .equals() vs .compareTo())

## 🎯 Objetivo
Dominar as duas armadilhas clássicas do `BigDecimal`: jamais instanciar passando `double` bruto no construtor e jamais comparar valores monetários com `.equals()`.

## 📖 Conceito (Aprenda antes de codar)
Muitos desenvolvedores aprendem que `BigDecimal` resolve os problemas financeiros do `double`, mas caem em duas armadilhas famosas na primeira semana usando a classe!

**Armadilha #1 — `new BigDecimal(0.1)` (com `double` sem aspas)**: quando você passa o literal `0.1` sem aspas para o construtor `new BigDecimal(double)`, o número já entra como um `double` binário impreciso! O `BigDecimal`, sendo extremamente fiel, registra todas as 55 casas decimais da sujeira binária: `0.1000000000000000055511151231257827021181583404541015625`! A forma correta é usar sempre o construtor com **`String`** (`new BigDecimal("0.1")`) ou `BigDecimal.valueOf(0.1)` (que converte para `String` internamente).

**Armadilha #2 — `BigDecimal.equals()` vs `.compareTo()`**: na matemática financeira, `R$ 25,0` e `R$ 25,00` têm exatamente o mesmo valor. Porém, `new BigDecimal("25.0").equals(new BigDecimal("25.00"))` retorna **`false`**! Isso ocorre porque o `.equals()` do `BigDecimal` exige que tanto o valor quanto a **escala (`scale` = número de casas decimais: `1` vs `2`)** sejam idênticos. Para comparar equivalência numérica ignorando zeros à direita, use **sempre `a.compareTo(b) == 0`**:

```java
import java.math.BigDecimal;

public class AuditoriaFiscal {
    public static void main(String[] args) {
        BigDecimal imposto = new BigDecimal("0.1"); // Certo: via String!
        BigDecimal notaA = new BigDecimal("100.0");
        BigDecimal notaB = new BigDecimal("100.00");

        System.out.println("equals (olha casas): " + notaA.equals(notaB));            // false!
        System.out.println("compareTo (olha valor): " + (notaA.compareTo(notaB) == 0)); // true!
    }
}
```

## 📝 O que fazer
1. Execute ou leia `Exercicio23.java` para ver os dois bugs em ação: `new BigDecimal(0.1)` imprimindo dezenas de casas sujas e `.equals()` dizendo que `25.0` é diferente de `25.00`!
2. Corrija `taxa` trocando `new BigDecimal(0.1)` por `new BigDecimal("0.10")` (ou `"0.1"` — veja o resultado esperado `0.10`).
3. Corrija a comparação entre `pagamentoRecebido` (`"25.0"`) e `valorBoleto` (`"25.00"`) usando `pagamentoRecebido.compareTo(valorBoleto) == 0`.

## 💡 Dica
Para memorizar o `.compareTo(outro)` em todo o Java: pense que o sinal da comparação fica no zero à direita! `a.compareTo(b) == 0` significa `a == b`; `a.compareTo(b) > 0` significa `a > b`; e `a.compareTo(b) < 0` significa `a < b`.

## ✅ Resultado esperado
```text
Taxa limpa: 0.10
Valores equivalentes (25.0 e 25.00)? true
```
