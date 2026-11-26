package formacao.exercicios.ex69;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;

public class Exercicio69 {

    static class Candidato {
        private final String nome;
        private final double nota;
        private final int idade;

        public Candidato(String nome, double nota, int idade) {
            this.nome = nome;
            this.nota = nota;
            this.idade = idade;
        }

        public String getNome() { return nome; }
        public double getNota() { return nota; }
        public int getIdade() { return idade; }
    }

    public static void main(String[] args) {
        List<Candidato> candidatos = new ArrayList<>(List.of(
            new Candidato("Carlos", 88.5, 29),
            new Candidato("Ana", 95.0, 24),
            new Candidato("Bruno", 88.5, 22),
            new Candidato("Diana", 95.0, 21)
        ));

        // TODO: Ordene candidatos por: maior nota (decrescente), menor idade (crescente) e nome.
        // Em seguida, imprima "=== Classificacao Final ===" e as 4 linhas numeradas com Locale.US.

        Comparator<Candidato> pendente = Comparator.comparing(Candidato::getNome);
        System.out.println("Total de candidatos para ordenar: " + candidatos.size() + " (" + (pendente != null) + ")");
    }
}
