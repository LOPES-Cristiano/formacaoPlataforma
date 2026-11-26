package formacao.exercicios.ex23;

import java.math.BigDecimal;

public class Exercicio23 {

    public static void main(String[] args) {
        // BUG 1: construtor new BigDecimal(double) herda toda a dizima binaria do IEEE 754!
        // TODO: Corrija para criar a BigDecimal com String "0.10"
        BigDecimal taxa = new BigDecimal(0.1);

        BigDecimal pagamentoRecebido = new BigDecimal("25.0");
        BigDecimal valorBoleto = new BigDecimal("25.00");

        // BUG 2: .equals() em BigDecimal compara tambem a escala (1 casa vs 2 casas) e retorna false!
        // TODO: Troque .equals(...) por .compareTo(...) == 0
        boolean quitado = pagamentoRecebido.equals(valorBoleto);

        System.out.println("Taxa limpa: " + taxa);
        System.out.println("Valores equivalentes (25.0 e 25.00)? " + quitado);
    }
}
