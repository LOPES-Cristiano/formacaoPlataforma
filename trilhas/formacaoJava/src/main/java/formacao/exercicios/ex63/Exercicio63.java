package formacao.exercicios.ex63;

import java.util.Arrays;

public class Exercicio63 {

    public static void main(String[] args) {
        int[] codigos = {101, 202, 303, 404};
        int somaFinal = 0;

        // PEGADINHA 1: Imprimir o array direto exibe "[I@..." em vez de "[101, 202, 303, 404]"!
        // TODO: Corrija usando Arrays.toString(codigos).
        System.out.println("Codigos originais: " + codigos);

        // PEGADINHA 2: Descomente o laco abaixo e corrija o "<=" que causa ArrayIndexOutOfBoundsException!
        /*
        for (int i = 0; i <= codigos.length; i++) {
            codigos[i] = codigos[i] * 2;
            somaFinal += codigos[i];
        }
        */

        // TODO: Corrija tambem a impressao final abaixo usando Arrays.toString(codigos).
        System.out.println("Codigos dobrados: " + codigos);
        System.out.println("Soma final: " + somaFinal);
    }
}
