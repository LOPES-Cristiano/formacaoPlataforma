import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;

record Produto(Long id, String nome, BigDecimal preco) {}

class ProdutoRepository {
    private final List<Produto> tabela = new ArrayList<>();
    private long sequenciaId = 0L;

    public Produto salvar(String nome, BigDecimal preco) {
        // TODO 1: Incremente sequenciaId, crie o Produto, salve na lista 'tabela' e retorne-o.
        return null;
    }

    public int contarRegistros() {
        return tabela.size();
    }
}

class ProdutoService {
    private final ProdutoRepository repository;

    public ProdutoService(ProdutoRepository repository) {
        this.repository = repository;
    }

    public Produto cadastrar(String nomeBruto, BigDecimal preco) {
        // TODO 2: Valide nomeBruto nulo/em branco ("Nome do produto obrigatorio")
        // e preco nulo ou <= 0 ("Preco deve ser maior que zero").
        // Normalize o nome com trim() e escale o preco para 2 casas (HALF_EVEN) antes de chamar repository.salvar.
        return null;
    }
}

class ProdutoController {
    private final ProdutoService service;

    public ProdutoController(ProdutoService service) {
        this.service = service;
    }

    public String postProduto(String nome, String precoTexto) {
        // TODO 3: Converta precoTexto para BigDecimal, chame service.cadastrar e formate:
        // "201 CREATED | #" + p.id() + " " + p.nome() + " (R$ " + p.preco() + ")"
        // Em caso de IllegalArgumentException, retorne "400 BAD REQUEST | " + e.getMessage()
        return "TODO: implementar camada Controller";
    }
}

public class Exercicio04 {
    public static void main(String[] args) {
        ProdutoRepository repository = new ProdutoRepository();
        ProdutoService service = new ProdutoService(repository);
        ProdutoController controller = new ProdutoController(service);

        System.out.println(controller.postProduto("  Teclado Mecanico  ", "350.0"));
        System.out.println(controller.postProduto("Mouse Sem Fio", "129.90"));
        System.out.println(controller.postProduto("   ", "99.00"));
        System.out.println(controller.postProduto("Monitor 4K", "0.00"));
        System.out.println("Total salvo no banco: " + repository.contarRegistros());
    }
}
