package formacao.exercicios.ex52;

import java.util.List;

public class Exercicio52 {

    record Pedido(String cliente, double valor, boolean pago) {}

    public static void main(String[] args) {
        List<Pedido> pedidos = List.of(
            new Pedido("Ana", 450.0, true),
            new Pedido("Bruno", 150.0, true),
            new Pedido("Carlos", 550.0, true),
            new Pedido("Diana", 800.0, false)
        );

        // TODO: Use stream().filter().map().sorted().toList() para listar clientes VIP
        // (pedidos pagos com valor > 200) em letras maiúsculas.

        // TODO: Use stream().filter().map().reduce() para calcular o total faturado dos pedidos pagos.

        System.out.println("Total de pedidos carregados: " + pedidos.size());
    }
}
