package formacao.exercicios.ex19;

import java.util.Objects;

public class Exercicio19 {

    public static void main(String[] args) {
        int primA = 500;
        int primB = 500;

        Integer wrapA = Integer.valueOf(500);
        Integer wrapB = Integer.valueOf(500);

        Double taxaA = Double.valueOf(19.90);
        Double taxaB = Double.valueOf(19.90);

        // TODO: 1. Imprima "Primitivos 500 == 500: " + (primA == primB)

        // TODO: 2. Imprima "Wrappers 500 == 500 (identidade): " + (wrapA == wrapB)

        // TODO: 3. Imprima "Wrappers 500 .equals (conteudo): " + wrapA.equals(wrapB)

        // TODO: 4. Imprima "Doubles iguais com Objects.equals: " + Objects.equals(taxaA, taxaB)
    }
}
