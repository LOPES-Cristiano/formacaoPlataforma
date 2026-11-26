import java.util.Locale;
import java.util.Objects;

interface GatewayPagamento {
    boolean cobrar(String cliente, double valor);
}

interface NotificadorCliente {
    String notificar(String cliente, String mensagem);
}

class PixGateway implements GatewayPagamento {
    @Override
    public boolean cobrar(String cliente, double valor) {
        return valor > 0 && valor <= 1000.0;
    }
}

class CartaoSemSaldoGateway implements GatewayPagamento {
    @Override
    public boolean cobrar(String cliente, double valor) {
        return false;
    }
}

class EmailNotificador implements NotificadorCliente {
    @Override
    public String notificar(String cliente, String mensagem) {
        return "Email para " + cliente + " -> Status: " + mensagem;
    }
}

class CheckoutService {
    // TODO 1: Declare os atributos 'private final GatewayPagamento gateway' e 'private final NotificadorCliente notificador'.

    public CheckoutService(GatewayPagamento gateway, NotificadorCliente notificador) {
        // TODO 2: Valide gateway e notificador com Objects.requireNonNull(..., "Dependencia obrigatoria")
        // e atribua aos campos finais.
    }

    public String processarCompra(String cliente, double valor) {
        // TODO 3: Cobre via gateway. Se aprovado, notifique "APROVADO R$ %.2f" (com Locale.US);
        // caso contrario, notifique "RECUSADO R$ %.2f" (com Locale.US).
        return "TODO: implementar injecao via construtor";
    }
}

public class Exercicio02 {
    public static void main(String[] args) {
        NotificadorCliente email = new EmailNotificador();

        CheckoutService checkoutPix = new CheckoutService(new PixGateway(), email);
        System.out.println(checkoutPix.processarCompra("Ana", 150.00));

        CheckoutService checkoutCartao = new CheckoutService(new CartaoSemSaldoGateway(), email);
        System.out.println(checkoutCartao.processarCompra("Bruno", 320.00));

        try {
            new CheckoutService(null, email);
            System.out.println("ERRO: deveria ter rejeitado dependencia nula");
        } catch (NullPointerException e) {
            System.out.println("Protecao construtor OK: " + e.getMessage());
        }
    }
}
