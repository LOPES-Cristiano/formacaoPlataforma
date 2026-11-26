package formacao.exercicios.ex20;

public class Exercicio20 {

    public static void main(String[] args) {
        Integer vendasAna = 100;
        Integer metaAna = 100;

        Integer vendasBruno = 128;
        Integer metaBruno = 128;

        // PEGADINHA DO INTEGER CACHE: 100 cai no cache (-128..127), mas 128 cria objetos distintos!
        // TODO: Corrija ambas as comparacoes abaixo trocando '==' por comparacao de conteudo (.equals / Objects.equals)
        boolean anaAprovada = (vendasAna == metaAna);
        boolean brunoAprovado = (vendasBruno == metaBruno);

        System.out.println("Ana bateu a meta (100)? " + anaAprovada);
        System.out.println("Bruno bateu a meta (128)? " + brunoAprovado);
    }
}
