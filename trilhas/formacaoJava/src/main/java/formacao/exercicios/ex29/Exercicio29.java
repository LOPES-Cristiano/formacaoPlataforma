package formacao.exercicios.ex29;

public class Exercicio29 {

    public static void main(String[] args) {
        String cupomNulo = null;
        String cupomEspacos = "   ";
        String cupomReal = "JAVA25";

        // BUG 1: ordem invertida chama .isBlank() antes de testar se eh diferente de null!
        boolean cupom1Valido = !cupomNulo.isBlank() && cupomNulo != null;

        // BUG 2: '&' simples nao faz curto-circuito e .isEmpty() aceita string cheia de espacos!
        boolean cupom2Valido = cupomEspacos != null & !cupomEspacos.isEmpty();

        boolean cupom3Valido = cupomReal != null && !cupomReal.isBlank();

        // TODO: Corrija cupom1Valido e cupom2Valido usando curto-circuito seguro (&&) e !isBlank()
        System.out.println("Cupom 1 (null) valido? " + cupom1Valido);
        System.out.println("Cupom 2 (apenas espacos) valido? " + cupom2Valido);
        System.out.println("Cupom 3 (JAVA25) valido? " + cupom3Valido);
    }
}
