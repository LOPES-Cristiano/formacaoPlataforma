package formacao.exercicios.ex56;

import java.util.List;

public class Exercicio56 {

    sealed interface Pagamento permits Pix, CartaoCredito, Boleto {}
    record Pix(double valor, String chave) implements Pagamento {}
    record CartaoCredito(double valor, int parcelas) implements Pagamento {}
    record Boleto(double valor, int diasVencimento) implements Pagamento {}

    public static String processar(Pagamento pagamento) {
        // TODO: Implemente o switch com pattern matching para Pix, CartaoCredito (com when parcelas > 1 e à vista) e Boleto.
        return "Pagamento pendente: " + pagamento;
    }

    public static void main(String[] args) {
        List<Pagamento> pagamentos = List.of(
            new Pix(150.0, "ana@pix.br"),
            new CartaoCredito(600.0, 3),
            new Boleto(250.0, 3)
        );

        // TODO: Percorra a lista e imprima processar(p) para cada item.
        pagamentos.forEach(p -> System.out.println(processar(p)));
    }
}
