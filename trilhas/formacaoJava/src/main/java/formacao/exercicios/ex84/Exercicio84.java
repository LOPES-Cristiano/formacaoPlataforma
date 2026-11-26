package formacao.exercicios.ex84;

import java.util.DoubleSummaryStatistics;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

public class Exercicio84 {

    record VendaRegional(String regiao, String vendedor, double valor) {}

    public static void main(String[] args) {
        List<VendaRegional> vendas = List.of(
            new VendaRegional("Sul", "Ana", 1200.00),
            new VendaRegional("Sudeste", "Bruno", 2500.00),
            new VendaRegional("Sul", "Carla", 800.00),
            new VendaRegional("Nordeste", "Diego", 1500.00),
            new VendaRegional("Sudeste", "Elena", 3000.00),
            new VendaRegional("Nordeste", "Fabio", 900.00)
        );

        // TODO 1: Obtenha DoubleSummaryStatistics e imprima a 1a linha com Locale.US.
        // TODO 2: Agrupe com Collectors.groupingBy(..., LinkedHashMap::new, Collectors.summingDouble(...))
        // e imprima o faturamento de cada regiao com Locale.US.

        DoubleSummaryStatistics s = new DoubleSummaryStatistics();
        Map<String, Double> m = new LinkedHashMap<>();
        System.out.printf(Locale.US, "Registros prontos: %d (%d/%d)%n",
            vendas.size(), s.getCount(), m.entrySet().stream().collect(Collectors.counting()));
    }
}
