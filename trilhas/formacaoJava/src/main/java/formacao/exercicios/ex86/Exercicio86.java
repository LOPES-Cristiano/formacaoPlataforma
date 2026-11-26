package formacao.exercicios.ex86;

import java.util.List;
import java.util.Locale;

public class Exercicio86 {

    sealed interface EventoPagamento permits PagamentoPix, PagamentoCartao, PagamentoBoleto {}

    record PagamentoPix(String chave, double valor) implements EventoPagamento {}
    record PagamentoCartao(String bandeira, int parcelas, double valor) implements EventoPagamento {}
    record PagamentoBoleto(String codigoFinal, double valor) implements EventoPagamento {}

    static String processarLiquidacao(EventoPagamento evento) {
        // TODO: Use switch (evento) exaustivo (sem default!) com Record Pattern Matching
        // e clausula 'when parcelas > 1' para formatar cada linha com Locale.US.
        return "Pendente: " + evento;
    }

    public static void main(String[] args) {
        List<EventoPagamento> lote = List.of(
            new PagamentoPix("financeiro@loja.com", 500.00),
            new PagamentoCartao("VISA", 1, 1000.00),
            new PagamentoCartao("MASTER", 6, 1000.00),
            new PagamentoBoleto("8899", 250.00)
        );

        // TODO: Percorra o lote imprimindo processarLiquidacao(ev) para cada item.
        System.out.printf(Locale.US, "Eventos prontos para Pattern Matching: %d%n", lote.size());
    }
}
