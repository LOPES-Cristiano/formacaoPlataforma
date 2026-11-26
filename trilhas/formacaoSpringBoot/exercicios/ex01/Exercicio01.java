interface RepositorioPedido {
    String salvar(String codigo);
}

class MySqlPedidoRepository implements RepositorioPedido {
    @Override
    public String salvar(String codigo) {
        return "[MySQL] Pedido persistido no disco: " + codigo;
    }
}

class MemoriaPedidoRepository implements RepositorioPedido {
    @Override
    public String salvar(String codigo) {
        return "[MEMORIA] Pedido salvo em RAM para teste: " + codigo;
    }
}

class PedidoService {
    // PROBLEMA: Forte acoplamento! O Service cria sua propria dependencia concreta.
    // TODO 1: Troque para 'private final RepositorioPedido repository;' e receba via construtor.
    private final MySqlPedidoRepository repository = new MySqlPedidoRepository();

    public String fecharPedido(String codigo) {
        // TODO 2: Valide codigo nulo/em branco lancando IllegalArgumentException("Codigo do pedido obrigatorio")
        // e retorne repository.salvar(codigo.trim()).
        return "TODO: desacoplar PedidoService antes de fechar " + codigo;
    }
}

public class Exercicio01 {
    public static void main(String[] args) {
        // TODO 3: Injete new MySqlPedidoRepository() em serviceProducao ("PED-901")
        // e crie serviceTeste injetando new MemoriaPedidoRepository() ("PED-902"), imprimindo ambos.
        PedidoService serviceProducao = new PedidoService();
        System.out.println(serviceProducao.fecharPedido("PED-901"));
    }
}
