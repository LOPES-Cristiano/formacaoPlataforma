package formacao.exercicios.ex14;

public class Exercicio14 {

    public static void main(String[] args) {
        // BUG FINANCEIRO: double usa ponto flutuante binario (IEEE 754) e erra nos centavos!
        double parcela1 = 0.10;
        double parcela2 = 0.20;
        double esperado = 0.30;

        double soma = parcela1 + parcela2;
        boolean bateu = (soma == esperado);

        // TODO: Substitua os doubles acima por java.math.BigDecimal usando Strings ("0.10", "0.20", "0.30"),
        //       some com .add(...) e compare com .compareTo(...) == 0 para obter o resultado esperado!
        System.out.println("Soma exata: " + soma);
        System.out.println("Bateu com 0.30? " + bateu);
    }
}
