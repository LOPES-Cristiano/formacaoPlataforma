import java.util.Locale;

class CotacaoFreteService {
    private static final double TAXA_FIXA = 20.00;
    private static final double CUSTO_POR_KG = 5.00;

    // BUG DE PRODUCAO: Estado mutavel guardado em um Bean Singleton compartilhado!
    // TODO 1: Remova estes campos de instancia mutaveis para tornar o Service stateless.
    private boolean freteGratisAtivo = false;
    private double pesoAcumulado = 0.0;

    public String calcularFrete(String cliente, double pesoKg, String cupom) {
        // TODO 2: Corrija o calculo usando APENAS variaveis locais:
        // - freteBase = TAXA_FIXA + (pesoKg * CUSTO_POR_KG)
        // - cupom "FRETEGRATIS" -> 0.00
        // - cupom "METADE" -> freteBase * 0.50
        // - sem cupom / outros -> freteBase
        pesoAcumulado += pesoKg;
        if ("FRETEGRATIS".equalsIgnoreCase(cupom)) {
            freteGratisAtivo = true;
        }
        double valorFinal = freteGratisAtivo ? 0.00 : TAXA_FIXA + (pesoAcumulado * CUSTO_POR_KG);
        return String.format(Locale.US, "Cliente: %s | Peso: %.1fkg | Frete: R$ %.2f (BUGADO)", cliente, pesoAcumulado, valorFinal);
    }
}

public class Exercicio05 {
    public static void main(String[] args) {
        // Unica instancia Singleton (exatamente como o Spring Boot gerencia um @Service)
        CotacaoFreteService singletonService = new CotacaoFreteService();

        System.out.println(singletonService.calcularFrete("Ana", 4.0, "FRETEGRATIS"));
        System.out.println(singletonService.calcularFrete("Bruno", 3.0, ""));
        System.out.println(singletonService.calcularFrete("Carla", 6.0, "METADE"));
    }
}
