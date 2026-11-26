import java.math.BigDecimal;

enum Role { CLIENTE, GERENTE, ADMIN }

record UsuarioAutenticado(Long id, String nome, Role role) {}

record Pedido(Long id, Long clienteDonoId, BigDecimal valor) {}

class AutorizadorService {
    public String visualizarPedido(UsuarioAutenticado user, Pedido nota) {
        // TODO 1: Se user == null -> "401 UNAUTHORIZED | Login obrigatorio".
        // Permita se ADMIN, GERENTE, ou (CLIENTE e dono do pedido) -> "200 OK | Pedido #" + nota.id() + " liberado para " + user.nome()
        // Caso contrario -> "403 FORBIDDEN | IDOR bloqueado: pedido pertence a outro cliente"
        return "TODO";
    }

    public String aprovarEstorno(UsuarioAutenticado user, BigDecimal valor) {
        // TODO 2: Se user == null -> "401 UNAUTHORIZED | Login obrigatorio".
        // - CLIENTE -> "403 FORBIDDEN | Perfil CLIENTE sem permissao de estorno"
        // - GERENTE acima de 1000.00 -> "403 FORBIDDEN | GERENTE limitado a estornos ate R$ 1000.00"
        // - GERENTE ate 1000.00 ou ADMIN -> "200 OK | Estorno de R$ " + valor + " aprovado por " + user.role()
        return "TODO";
    }
}

public class Exercicio18 {
    public static void main(String[] args) {
        AutorizadorService authz = new AutorizadorService();

        UsuarioAutenticado clienteAna = new UsuarioAutenticado(10L, "Ana", Role.CLIENTE);
        UsuarioAutenticado gerenteMarcos = new UsuarioAutenticado(20L, "Marcos", Role.GERENTE);
        UsuarioAutenticado adminCarla = new UsuarioAutenticado(1L, "Carla", Role.ADMIN);

        Pedido pedidoDaAna = new Pedido(501L, 10L, new BigDecimal("199.90"));
        Pedido pedidoDoBruno = new Pedido(502L, 99L, new BigDecimal("890.00"));

        System.out.println("Cliente dono     -> " + authz.visualizarPedido(clienteAna, pedidoDaAna));
        System.out.println("Ataque IDOR      -> " + authz.visualizarPedido(clienteAna, pedidoDoBruno));
        System.out.println("Gerente leitura  -> " + authz.visualizarPedido(gerenteMarcos, pedidoDoBruno));
        System.out.println("Estorno Gerente  -> " + authz.aprovarEstorno(gerenteMarcos, new BigDecimal("2500.00")));
        System.out.println("Estorno Admin    -> " + authz.aprovarEstorno(adminCarla, new BigDecimal("2500.00")));
    }
}
