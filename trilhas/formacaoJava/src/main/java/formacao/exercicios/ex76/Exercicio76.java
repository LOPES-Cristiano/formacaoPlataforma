package formacao.exercicios.ex76;

import java.util.Locale;

public class Exercicio76 {

    static class SaldoInsuficienteException extends RuntimeException {
        public SaldoInsuficienteException(double saldoAtual, double valorSolicitado) {
            // TODO: Chame super(...) com String.format(Locale.US, ...).
            super("Saldo insuficiente");
        }
    }

    static class CarteiraDigital {
        private double saldo;

        public CarteiraDigital(double saldoInicial) {
            this.saldo = saldoInicial;
        }

        public void sacar(double valor) {
            // TODO: Valide valor <= 0 (IllegalArgumentException) e valor > saldo (SaldoInsuficienteException).
            // Se tudo estiver valido, subtraia do saldo.
        }

        public double getSaldo() {
            return saldo;
        }
    }

    static void tentarSaque(CarteiraDigital carteira, double valor) {
        // TODO: Tente sacar e imprima sucesso (Locale.US) ou capture as excecoes imprimindo e.getMessage().
    }

    public static void main(String[] args) {
        CarteiraDigital carteira = new CarteiraDigital(500.00);
        // TODO: Teste tentarSaque para 150.00, -20.00 e 400.00.
        System.out.printf(Locale.US, "Carteira criada com R$ %.2f%n", carteira.getSaldo());
    }
}
