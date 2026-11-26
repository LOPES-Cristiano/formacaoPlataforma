package formacao.exercicios.ex33;

import java.util.Locale;

public class Exercicio33 {

    public static void main(String[] args) {
        String regiaoDestino = "NORTE";
        double pesoKg = 10.0;

        // TODO: 1. Crie 'final double custoFrete = switch (regiaoDestino) { ... };'
        //          - "SUDESTE" -> pesoKg * 2.50
        //          - "SUL", "CENTRO-OESTE" -> pesoKg * 3.20
        //          - "NORDESTE" -> pesoKg * 4.00
        //          - "NORTE" -> bloco { ... } somando (pesoKg * 4.50) + taxaFluvial (15.00) com 'yield'
        //          - default -> pesoKg * 5.00

        // TODO: 2. Crie 'final int prazoDias = switch (regiaoDestino) { ... };'
        //          ("SUDESTE"->2, "SUL"/"CENTRO-OESTE"->4, "NORDESTE"->6, "NORTE"->8, default->10)

        // TODO: 3. Imprima as duas linhas conforme o resultado esperado (use printf com Locale.US no frete)
    }
}
