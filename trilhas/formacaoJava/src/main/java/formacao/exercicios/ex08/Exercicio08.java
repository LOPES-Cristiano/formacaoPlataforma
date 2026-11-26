package formacao.exercicios.ex08;

public class Exercicio08 {

    public static void main(String[] args) {
        int pontos = 5;
        int partidas = 2;

        // BUG 1: divisao entre dois 'int' descarta os decimais antes de guardar no double!
        // TODO: Corrija a linha abaixo para calcular 2.5 em vez de 2.0
        double media = pontos / partidas;

        int frete = 10;
        int seguro = 5;

        System.out.println("Media por partida: " + media);

        // BUG 2: concatenacao da esquerda para a direita transforma 10 + 5 em "105"!
        // TODO: Corrija a linha abaixo usando parenteses para imprimir "Taxas: 15"
        System.out.println("Taxas: " + frete + seguro);
    }
}
