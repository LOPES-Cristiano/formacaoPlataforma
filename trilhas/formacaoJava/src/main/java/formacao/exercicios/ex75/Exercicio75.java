package formacao.exercicios.ex75;

public class Exercicio75 {

    static void processarParcelamento(String entradaValor, String entradaParcelas) {
        // TODO: Envolva o parseInt e a divisao em try / catch (NumberFormatException) /
        // catch (ArithmeticException) / finally conforme o README.
        System.out.println("Processando: " + entradaValor + " em " + entradaParcelas);
    }

    public static void main(String[] args) {
        // TODO: Execute os 3 cenarios de teste: ("1200", "4"), ("1200", "zero") e ("1200", "0").
        processarParcelamento("1200", "4");
    }
}
