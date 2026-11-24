interface PedidoRepository {
    String salvar(String codigo);
}

class PostgresRepository implements PedidoRepository {
    public String salvar(String codigo) {
        return "Pedido salvo via PostgresRepository: " + codigo;
    }
}

class PedidoService {
    private final PedidoRepository repo;
    PedidoService(PedidoRepository repo) { this.repo = repo; }
    String criar(String codigo) { return repo.salvar(codigo); }
}

public class Exercicio01 {
    public static void main(String[] args) {
        PedidoService service = new PedidoService(new PostgresRepository());
        System.out.println(service.criar("#101"));
    }
}
