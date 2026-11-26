package formacao.exercicios.ex89;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class Exercicio89 {

    record Lancamento(String id, BigDecimal valor) {}

    public static void main(String[] args) {
        List<Lancamento> lancamentosInternos = List.of(
            new Lancamento("TX-100", new BigDecimal("250.00")),
            new Lancamento("TX-101", new BigDecimal("89.90")),
            new Lancamento("TX-102", new BigDecimal("1200.00")),
            new Lancamento("TX-103", new BigDecimal("45.00"))
        );

        List<Lancamento> lancamentosBanco = List.of(
            new Lancamento("TX-100", new BigDecimal("250.00")),
            new Lancamento("TX-101", new BigDecimal("84.90")),
            new Lancamento("TX-103", new BigDecimal("45.00")),
            new Lancamento("TX-999", new BigDecimal("310.00"))
        );

        Map<String, BigDecimal> mapaInterno = new LinkedHashMap<>();
        Map<String, BigDecimal> mapaBanco = new LinkedHashMap<>();
        List<String> conciliadas = new ArrayList<>();
        List<String> divergentes = new ArrayList<>();
        List<String> pendentesNoBanco = new ArrayList<>();
        List<String> orfasNoExtrato = new ArrayList<>();

        // TODO: Preencha os dois mapas, classifique as transacoes nas 4 listas e imprima o relatorio.
        System.out.println("Internos: " + lancamentosInternos.size() + " | Banco: " + lancamentosBanco.size()
            + " | Conciliadas: " + (mapaInterno.size() + mapaBanco.size() + conciliadas.size()
            + divergentes.size() + pendentesNoBanco.size() + orfasNoExtrato.size()));
    }
}
