package formacao.exercicios.ex83;

import java.util.Comparator;
import java.util.List;
import java.util.Locale;

public class Exercicio83 {

    record PedidoStream(String id, String cliente, double valor, boolean pago) {}

    public static void main(String[] args) {
        List<PedidoStream> pedidos = List.of(
            new PedidoStream("PED-01", "Ana", 350.00, true),
            new PedidoStream("PED-02", "Bruno", 90.00, true),
            new PedidoStream("PED-03", "Carla", 820.00, false),
            new PedidoStream("PED-04", "Diego", 510.00, true),
            new PedidoStream("PED-05", "Elena", 190.00, true)
        );

        // TODO: Crie List<String> destaques usando pedidos.stream(), filter, sorted, map e toList().
        // Depois imprima as 2 linhas conforme o README.
        Comparator<PedidoStream> ord = Comparator.comparingDouble(PedidoStream::valor);
        System.out.printf(Locale.US, "Pedidos na base: %d (%s)%n", pedidos.size(), ord != null);
    }
}
