package formacao.exercicios.ex79;

import java.util.ArrayList;
import java.util.List;

public class Exercicio79 {

    public static void main(String[] args) {
        String brutoSensores = """
                  temp=24c   
                
                   umid=60%  
                     
                pressao=1013hPa  
                """;

        List<String> sensoresLimpos = new ArrayList<>();

        // TODO 1: Percorra as linhas de brutoSensores, descarte linhas isBlank(),
        // aplique strip().toUpperCase() e adicione em sensoresLimpos.

        // TODO 2: Gere um Text Block JSON formatado com lote "NORTE-01",
        // totalSensores e leituras, e imprima conforme o README.
        System.out.println("Tamanho bruto: " + brutoSensores.length() + " | Limpos: " + sensoresLimpos.size());
    }
}
