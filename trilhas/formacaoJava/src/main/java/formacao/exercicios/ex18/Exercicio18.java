package formacao.exercicios.ex18;

public class Exercicio18 {

    public static void main(String[] args) {
        int precoBase = 150;
        Integer descontoCupom = null; // Cliente finalizou a compra sem informar cupom

        // BUG EM TEMPO DE EXECUCAO: unboxing invisivel chama descontoCupom.intValue() em null!
        // TODO: Proteja o desempacotamento criando 'int descontoSeguro' (valendo 0 se descontoCupom for null)
        //       e corrija o calculo abaixo para nao lancar NullPointerException!
        int precoFinal = precoBase - descontoCupom;

        System.out.println("Desconto aplicado: " + descontoCupom);
        System.out.println("Preco final: " + precoFinal);
    }
}
