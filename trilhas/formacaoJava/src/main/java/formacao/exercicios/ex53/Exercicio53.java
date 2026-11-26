package formacao.exercicios.ex53;

import java.util.Locale;

public class Exercicio53 {

    public static void main(String[] args) {
        int base = 7;
        double saldo = 1000.00;
        double taxaMensal = 0.02;

        // TODO 1: Imprima "=== Tabuada do 7 (1 a 5) ===" e gere as 5 linhas da tabuada.

        // TODO 2: Imprima "=== Evolucao Juros Compostos ===" e simule 4 meses de rendimento composto com Locale.US.

        System.out.printf(Locale.US, "Configuracao inicial -> base: %d | saldo: R$ %.2f%n", base, saldo);
    }
}
