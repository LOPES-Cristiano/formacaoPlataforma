# Exercício 24 — Desafio Caça-Bugs — Auditando um Fechamento de Caixa Cheio de Pegadinhas

## 🎯 Objetivo
Integrar todo o aprendizado dos Módulos 1 e 2 encontrando e consertando 5 bugs reais em um relatório de fechamento de caixa.

## 📖 Conceito (Aprenda antes de codar)
Chegou a hora de colocar seu olho clínico à prova! Em revisões de código (*Code Reviews*) no mercado de trabalho, os problemas raramente vêm com um letreiro piscando: eles aparecem misturados em uma mesma rotina de fechamento financeiro ou conciliação de pedidos.

Neste desafio integrador, um desenvolvedor apressado escreveu a rotina de auditoria de uma filial e deixou **cinco armadilhas clássicas** espalhadas pelo método `main`:
1. **Divisão inteira truncada** ao calcular percentual de metas (`3 / 4` gerando `0` antes de multiplicar por `100.0`).
2. **Unboxing nulo** em um bônus opcional (`Integer bonusExtra = null`) somado diretamente a um `int`.
3. **`Integer` fora do cache (`250`)** comparado com `==` em vez de `.equals()`.
4. **`String` fora da *String Pool*** comparada com `==` em vez do padrão `"LITERAL".equals(variavel)`.
5. **`BigDecimal` com escalas diferentes** (`"150.5"` vs `"150.50"`) comparado com `.equals()` em vez de `.compareTo() == 0`.

Relembre o checklist de auditoria rápida para código Java confiável:

```java
import java.math.BigDecimal;
import java.util.Objects;

public class ChecklistAuditoria {
    public static void main(String[] args) {
        double taxaSucesso = ((double) 3 / 4) * 100.0;                  // 1. Cast antes de dividir
        int extra = Objects.requireNonNullElse((Integer) null, 0);      // 2. Null-safe unboxing
        boolean idOk = Objects.equals(Integer.valueOf(300), 300);       // 3. equals para Wrappers
        boolean statusOk = "APROVADO".equals(new String("APROVADO"));   // 4. equals para Strings
        boolean saldoOk = new BigDecimal("10.0").compareTo(new BigDecimal("10.00")) == 0; // 5. compareTo

        System.out.println(taxaSucesso + "% | " + extra + " | " + (idOk && statusOk && saldoOk));
    }
}
```

## 📝 O que fazer
1. Conserte o **Bug 1** convertendo `lojasComMeta` para `(double)` antes de dividir por `totalLojas` para obter `75.0%`.
2. Conserte o **Bug 2** tratando `bonusExtra` (`null`) com `Objects.requireNonNullElse(bonusExtra, 0)` (ou ternário) antes de somar com `comissaoBase` (`120`).
3. Conserte o **Bug 3** e o **Bug 4** substituindo `==` por `Objects.equals(codigoFilialA, codigoFilialB)` e `"FECHADO".equals(statusTurno)`.
4. Conserte o **Bug 5** comparando `caixaApurado` (`"150.5"`) e `caixaEsperado` (`"150.50"`) com `.compareTo(...) == 0`.

## 💡 Dica
Resolva um bug por vez seguindo os comentários numerados `// BUG 1` até `// BUG 5` no arquivo `Exercicio24.java`. Sem corrigir o Bug 2 (`bonusExtra = null`), o programa nem chega nas linhas seguintes porque para no `NullPointerException`!

## ✅ Resultado esperado
```text
Percentual de metas: 75.0%
Comissao total: 120
Mesma filial (250)? true
Turno encerrado? true
Caixa bateu? true
```
