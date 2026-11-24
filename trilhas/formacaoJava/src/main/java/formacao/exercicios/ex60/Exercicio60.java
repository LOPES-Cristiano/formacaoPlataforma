package formacao.exercicios.ex60;

import java.time.LocalDate;
import java.util.List;

public class Exercicio60 {

    enum TipoLancamento { RECEITA, DESPESA }

    record Lancamento(
        LocalDate data,
        String descricao,
        String categoria,
        TipoLancamento tipo,
        double valor
    ) {}

    public static void main(String[] args) {
        List<Lancamento> lancamentos = List.of(
            new Lancamento(LocalDate.of(2026, 11, 5), "Salário", "Trabalho", TipoLancamento.RECEITA, 7500.0),
            new Lancamento(LocalDate.of(2026, 11, 10), "Freelance", "Trabalho", TipoLancamento.RECEITA, 1000.0),
            new Lancamento(LocalDate.of(2026, 11, 6), "Aluguel", "Moradia", TipoLancamento.DESPESA, 2200.0),
            new Lancamento(LocalDate.of(2026, 11, 12), "Supermercado", "Alimentação", TipoLancamento.DESPESA, 920.0),
            new Lancamento(LocalDate.of(2026, 11, 15), "Combustível", "Transporte", TipoLancamento.DESPESA, 300.0)
        );

        // TODO: Calcule total de receitas, total de despesas e saldo líquido.
        // TODO: Agrupe despesas por categoria somando os valores (Collectors.groupingBy + summingDouble).
        // TODO: Encontre a maior despesa com Stream.max e imprima o relatório final formatado.
        System.out.println("Lançamentos carregados: " + lancamentos.size());
    }
}
