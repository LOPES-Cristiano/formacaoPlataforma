package formacao.exercicios.ex77;

public class Exercicio77 {

    enum StatusPedido {
        // TODO: Atualize as 4 constantes passando (codigo, descricao, permiteCancelamento):
        AGUARDANDO_PAGAMENTO,
        PAGO,
        EM_TRANSPORTE,
        ENTREGUE;

        // TODO: Declare atributos private final, construtor, getters, resumir() e static porCodigo(int codigo).
    }

    public static void main(String[] args) {
        // TODO: Liste todos os StatusPedido usando values() + resumir(), e consulte porCodigo(3).
        System.out.println("Total de status definidos: " + StatusPedido.values().length);
    }
}
