import java.math.BigDecimal;
import java.util.List;
import java.util.function.Predicate;

record ItemCatalogo(Long id, String nome, String categoria, BigDecimal preco, boolean ativo) {}

record FiltroBusca(String categoria, BigDecimal precoMaximo, String termo, Boolean apenasAtivos) {}

class ProdutoSpecs {
    public static Predicate<ItemCatalogo> comCategoria(String categoria) {
        // TODO 1: Se categoria == null || isBlank, retorne p -> true; senao compare equalsIgnoreCase(categoria.trim()).
        return p -> false;
    }

    public static Predicate<ItemCatalogo> comPrecoMaximo(BigDecimal precoMax) {
        // TODO 2: Se precoMax == null, retorne p -> true; senao p.preco().compareTo(precoMax) <= 0.
        return p -> false;
    }

    public static Predicate<ItemCatalogo> contendoTermo(String termo) {
        // TODO 3: Se termo == null || isBlank, retorne p -> true; senao verifique contains case-insensitive no nome.
        return p -> false;
    }

    public static Predicate<ItemCatalogo> apenasAtivos(Boolean somenteAtivos) {
        // TODO 4: Se Boolean.TRUE.equals(somenteAtivos), exija p.ativo(); caso contrario, retorne p -> true.
        return p -> false;
    }
}

class CatalogoBuscaService {
    public List<String> buscarNomes(List<ItemCatalogo> base, FiltroBusca f) {
        // TODO 5: Componha as 4 specs de ProdutoSpecs usando .and(...) e filtre o stream retornando os nomes.
        Predicate<ItemCatalogo> specComposta = ProdutoSpecs.comCategoria(f.categoria());
        return base.stream().filter(specComposta).map(ItemCatalogo::nome).toList();
    }
}

public class Exercicio20 {
    public static void main(String[] args) {
        List<ItemCatalogo> catalogo = List.of(
                new ItemCatalogo(1L, "Teclado Mecanico", "PERIFERICOS", new BigDecimal("350.00"), true),
                new ItemCatalogo(2L, "Mouse Sem Fio", "PERIFERICOS", new BigDecimal("180.00"), true),
                new ItemCatalogo(3L, "Headset Studio Pro", "PERIFERICOS", new BigDecimal("650.00"), true),
                new ItemCatalogo(4L, "Webcam HD Descontinuada", "PERIFERICOS", new BigDecimal("150.00"), false),
                new ItemCatalogo(5L, "Monitor Ultrawide", "MONITORES", new BigDecimal("1890.00"), true),
                new ItemCatalogo(6L, "Monitor Antigo VGA", "MONITORES", new BigDecimal("290.00"), false),
                new ItemCatalogo(7L, "Cadeira Gamer", "MOVEIS", new BigDecimal("1200.00"), true)
        );

        CatalogoBuscaService service = new CatalogoBuscaService();

        FiltroBusca f1 = new FiltroBusca("perifericos", new BigDecimal("400.00"), null, true);
        FiltroBusca f2 = new FiltroBusca(null, null, "MONITOR", false);
        FiltroBusca f3 = new FiltroBusca(null, null, "   ", true);

        System.out.println("Busca 1 (Perifericos <= 400 ativos): " + service.buscarNomes(catalogo, f1));
        System.out.println("Busca 2 (Termo 'monitor' qualquer status): " + service.buscarNomes(catalogo, f2));
        System.out.println("Busca 3 (Sem filtros, apenas ativos): " + service.buscarNomes(catalogo, f3));
    }
}
