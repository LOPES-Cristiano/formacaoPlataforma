package formacao.exercicios.ex71;

import java.util.LinkedHashMap;
import java.util.Map;

public class Exercicio71 {

    public static void main(String[] args) {
        String[] votos = {"Java", "Python", "Java", "Go", "Java", "Python"};
        Map<String, Integer> placar = new LinkedHashMap<>();

        // TODO 1: Conte a frequencia de cada linguagem em 'placar' usando getOrDefault(voto, 0) + 1.

        // TODO 2: Percorra placar.entrySet() imprimindo cada linguagem e descobrindo a vencedora.

        // TODO 3: Imprima os votos de "Rust" com getOrDefault e a linha da linguagem vencedora.
        System.out.println("Total de cedulas: " + votos.length + " | Entradas no mapa: " + placar.size());
    }
}
