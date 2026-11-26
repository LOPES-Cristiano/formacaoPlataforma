package formacao.exercicios.ex24;

import java.math.BigDecimal;

public class Exercicio24 {

    public static void main(String[] args) {
        int lojasComMeta = 3;
        int totalLojas = 4;

        // BUG 1: divisao inteira 3 / 4 vira 0 antes de multiplicar por 100.0!
        double percentualMetas = (lojasComMeta / totalLojas) * 100.0;

        int comissaoBase = 120;
        Integer bonusExtra = null;

        // BUG 2: unboxing invisivel de Integer null lanca NullPointerException!
        int comissaoTotal = comissaoBase + bonusExtra;

        Integer codigoFilialA = 250;
        Integer codigoFilialB = 250;

        // BUG 3: 250 esta fora do IntegerCache (-128..127), entao '==' compara enderecos distintos!
        boolean mesmaFilial = (codigoFilialA == codigoFilialB);

        String statusTurno = new String("FECHADO");

        // BUG 4: String fora do Pool comparada com '==' retorna false!
        boolean turnoEncerrado = (statusTurno == "FECHADO");

        BigDecimal caixaApurado = new BigDecimal("150.5");
        BigDecimal caixaEsperado = new BigDecimal("150.50");

        // BUG 5: .equals() em BigDecimal reprova escalas diferentes (150.5 vs 150.50)!
        boolean caixaBateu = caixaApurado.equals(caixaEsperado);

        System.out.println("Percentual de metas: " + percentualMetas + "%");
        System.out.println("Comissao total: " + comissaoTotal);
        System.out.println("Mesma filial (250)? " + mesmaFilial);
        System.out.println("Turno encerrado? " + turnoEncerrado);
        System.out.println("Caixa bateu? " + caixaBateu);
    }
}
