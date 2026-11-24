package formacao.exercicios.ex58;

import java.util.List;

public class Exercicio58 {

    record ItemRecibo(String nome, int quantidade, double precoUnitario) {
        double subtotal() {
            return quantidade * precoUnitario;
        }
    }

    public static void main(String[] args) {
        List<ItemRecibo> itens = List.of(
            new ItemRecibo("Café Especial", 2, 35.0),
            new ItemRecibo("Filtro Papel", 1, 18.5)
        );

        // TODO: Use StringBuilder para montar as linhas de cada item.
        // TODO: Use um Text Block (""") com .formatted(...) para gerar o recibo completo.
        String cabecalho = """
                ==============================
                        RECIBO DE COMPRA
                ==============================
                """;
        System.out.print(cabecalho);
        System.out.println("Itens no recibo: " + itens.size());
    }
}
