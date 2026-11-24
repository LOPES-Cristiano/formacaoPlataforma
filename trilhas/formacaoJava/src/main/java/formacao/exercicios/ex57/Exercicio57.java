package formacao.exercicios.ex57;

public class Exercicio57 {

    // TODO: Crie a classe static SaldoInsuficienteException extends RuntimeException
    // armazenando saldoAtual e valorSolicitado.

    static class ContaBancaria {
        private double saldo;

        public ContaBancaria(double saldoInicial) {
            this.saldo = saldoInicial;
        }

        public double getSaldo() {
            return saldo;
        }

        public void sacar(double valor) {
            // TODO: Valide valor > 0 e verifique se valor <= saldo,
            // lançando SaldoInsuficienteException quando necessário.
            this.saldo -= valor;
        }
    }

    public static void main(String[] args) {
        ContaBancaria conta = new ContaBancaria(500.0);
        // TODO: Realize um saque de 200.0 e depois tente sacar 500.0 dentro de um try/catch.
        System.out.printf("Saldo inicial: R$ %.2f%n", conta.getSaldo());
    }
}
