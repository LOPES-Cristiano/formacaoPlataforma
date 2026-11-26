import java.util.List;

record Page<T>(List<T> content, int page, int size, long totalElements, int totalPages, boolean hasNext) {
    public String resumir() {
        return "items=" + content + " | page=" + page + "/" + totalPages
                + " | total=" + totalElements + " | size=" + size + " | hasNext=" + hasNext;
    }
}

class Paginador {
    private static final int MAX_SIZE = 50;

    public static <T> Page<T> paginar(List<T> baseCompleta, int page, int size) {
        // TODO 1: Valide page < 0 || size <= 0 lancando IllegalArgumentException("Parametros page e size invalidos").
        // TODO 2: Limite size a MAX_SIZE (50), calcule totalElements e totalPages (usando Math.ceilDiv quando nao vazia).
        // TODO 3: Recorte a sublista segura (ou List.of() se inicio >= total) e calcule hasNext = (page + 1) < totalPages.
        return new Page<>(List.of(), page, size, 0, 0, false);
    }
}

public class Exercicio19 {
    public static void main(String[] args) {
        List<String> pedidos = List.of(
                "PED-01", "PED-02", "PED-03", "PED-04", "PED-05",
                "PED-06", "PED-07", "PED-08", "PED-09", "PED-10"
        );

        System.out.println("Pagina 0 -> " + Paginador.paginar(pedidos, 0, 4).resumir());
        System.out.println("Pagina 2 -> " + Paginador.paginar(pedidos, 2, 4).resumir());
        System.out.println("Pagina 9 -> " + Paginador.paginar(pedidos, 9, 4).resumir());

        Page<String> comTeto = Paginador.paginar(pedidos, 0, 5000);
        System.out.println("Teto max -> size solicitado=5000, size aplicado=" + comTeto.size());
    }
}
