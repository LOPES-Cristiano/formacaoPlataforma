# Exercício 13 — Convertendo Texto e Números (Integer.parseInt, Double.parseDouble, String.valueOf)

## 🎯 Objetivo
Converter textos vindos de formulários ou arquivos em tipos numéricos (`parseInt`, `parseDouble`) e transformar números de volta em texto (`String.valueOf`).

## 📖 Conceito (Aprenda antes de codar)
No mundo real, dados quase sempre chegam ao seu backend como **texto (`String`)**: campos de formulário HTML, parâmetros de URL (`?pagina=2`), variáveis de ambiente e linhas de arquivos CSV são todos textos. Se você tentar usar casting direto como `(int) "4"`, o compilador bloqueia na hora (*incompatible types: String cannot be converted to int*), porque uma referência de objeto na Heap não pode ser "cortada" como bits de um número na Stack!

Para extrair o valor numérico real de dentro de uma `String`, usamos os métodos estáticos de análise (*parsing*) das classes utilitárias do Java:
- `Integer.parseInt("42")` -> analisa os caracteres e devolve um `int` primitivo (`42`).
- `Double.parseDouble("19.90")` -> analisa texto com ponto decimal e devolve um `double` primitivo (`19.9`).
- `Long.parseLong("9000000000")` -> devolve um `long` primitivo.

Já no caminho inverso — transformar qualquer primitivo em `String` de forma explícita e limpa, sem gambiarras como `"" + numero` — o padrão profissional é `String.valueOf(valor)`:

```java
import java.util.Locale;

public class LeitorCsv {
    public static void main(String[] args) {
        String parcelasCsv = "3";
        String valorParcelaCsv = "59.90";

        int parcelas = Integer.parseInt(parcelasCsv);
        double valorParcela = Double.parseDouble(valorParcelaCsv);
        double total = parcelas * valorParcela;

        String etiqueta = "PED-" + String.valueOf(1042);
        System.out.printf(Locale.US, "%s | Total: %.2f%n", etiqueta, total);
    }
}
```

## 📝 O que fazer
1. Converta `String qtdTexto = "4";` para `int quantidade` usando `Integer.parseInt`.
2. Converta `String precoTexto = "29.90";` para `double precoUnitario` usando `Double.parseDouble` e calcule `double total = quantidade * precoUnitario;`.
3. Monte `String codigoRecibo = String.valueOf(ano) + "-" + String.valueOf(sequencial);` usando `ano = 2026` e `sequencial = 85`.
4. Imprima a quantidade, o total formatado com `printf(Locale.US, "Total calculado: %.2f%n", total)` e o código do recibo.

## 💡 Dica
Cuidado com espaços em branco ou vírgula brasileira! `Integer.parseInt(" 4 ")` ou `Double.parseDouble("29,90")` explodem em tempo de execução com `NumberFormatException`. Quando o texto vier de entrada humana, higienize antes com `.trim()` e `.replace(",", ".")`!

## ✅ Resultado esperado
```text
Quantidade convertida: 4
Total calculado: 119.60
Codigo do recibo: 2026-85
```
