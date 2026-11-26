import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

enum StatusSaude { UP, DOWN }

interface IndicadorSaude {
    String componente();
    StatusSaude checar();
}

record RespostaActuator(int httpStatus, StatusSaude statusGeral, Map<String, StatusSaude> detalhes) {
    public String formatar() {
        return "http=" + httpStatus + " | status=" + statusGeral + " | detalhes=" + detalhes;
    }
}

class ReadinessAggregator {
    public RespostaActuator verificarSaude(List<IndicadorSaude> indicadores) {
        // TODO 1: Preencha um LinkedHashMap<String, StatusSaude> com o resultado de cada indicador.
        // Se houver qualquer DOWN, retorne httpStatus=503 e StatusSaude.DOWN; caso contrario 200 e StatusSaude.UP.
        return new RespostaActuator(200, StatusSaude.UP, Map.of());
    }
}

class LoggerEstruturado {
    public static String registrar(String nivel, String traceId, String componente, String mensagem) {
        // TODO 2: Se traceId for null ou isBlank(), use "sem-trace".
        // Retorne: "[" + nivel + "] [traceId=" + traceEfetivo + "] [comp=" + componente + "] " + mensagem
        return mensagem;
    }
}

public class Exercicio23 {
    static IndicadorSaude criarIndicador(String nome, boolean saudavel) {
        return new IndicadorSaude() {
            @Override public String componente() { return nome; }
            @Override public StatusSaude checar() { return saudavel ? StatusSaude.UP : StatusSaude.DOWN; }
        };
    }

    public static void main(String[] args) {
        ReadinessAggregator actuator = new ReadinessAggregator();

        RespostaActuator cenarioSaudavel = actuator.verificarSaude(List.of(
                criarIndicador("postgres", true),
                criarIndicador("redis", true)
        ));
        RespostaActuator cenarioDegradado = actuator.verificarSaude(List.of(
                criarIndicador("postgres", true),
                criarIndicador("redis", false)
        ));

        System.out.println("Health cenario 1 -> " + cenarioSaudavel.formatar());
        System.out.println("Health cenario 2 -> " + cenarioDegradado.formatar());

        String traceRequisicao = "trc-7f3a";
        System.out.println(LoggerEstruturado.registrar("INFO", traceRequisicao, "PedidoController", "Recebido POST /api/pedidos"));
        System.out.println(LoggerEstruturado.registrar("WARN", traceRequisicao, "GatewayPix", "Latencia acima de 800ms detectada"));
        System.out.println(LoggerEstruturado.registrar("ERROR", "   ", "JobNoturno", "Falha ao sincronizar lote"));
    }
}
