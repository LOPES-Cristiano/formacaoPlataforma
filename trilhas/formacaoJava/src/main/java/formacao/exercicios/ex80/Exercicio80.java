package formacao.exercicios.ex80;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class Exercicio80 {

    static final DateTimeFormatter FMT = DateTimeFormatter.ofPattern("dd/MM/yyyy");

    enum Especialidade {
        CLINICA_GERAL(180.00, 30),
        CARDIOLOGIA(320.00, 45);

        private final double valor;
        private final int duracaoMinutos;

        Especialidade(double valor, int duracaoMinutos) {
            this.valor = valor;
            this.duracaoMinutos = duracaoMinutos;
        }

        public double getValor() { return valor; }
        public int getDuracaoMinutos() { return duracaoMinutos; }
    }

    static class AgendamentoInvalidoException extends RuntimeException {
        public AgendamentoInvalidoException(String mensagem) {
            super(mensagem);
        }
    }

    static class Consulta {
        private final String paciente;
        private final Especialidade especialidade;
        private final LocalDate data;

        public Consulta(String paciente, Especialidade especialidade, LocalDate data) {
            this.paciente = paciente;
            this.especialidade = especialidade;
            this.data = data;
        }

        public String getPaciente() { return paciente; }
        public Especialidade getEspecialidade() { return especialidade; }
        public LocalDate getData() { return data; }
    }

    static class AgendaClinica {
        private final LocalDate dataReferencia;
        private final List<Consulta> confirmadas = new ArrayList<>();

        public AgendaClinica(LocalDate dataReferencia) {
            this.dataReferencia = dataReferencia;
        }

        public Consulta agendar(String paciente, Especialidade especialidade, LocalDate data) {
            // TODO: Valide nome em branco, data anterior a dataReferencia (isBefore)
            // e fim de semana (DayOfWeek.SATURDAY ou DayOfWeek.SUNDAY), lancando AgendamentoInvalidoException.
            // Caso valido, crie a Consulta, adicione em confirmadas e retorne-a.
            return null;
        }

        public List<Consulta> getConfirmadas() { return confirmadas; }
    }

    public static void main(String[] args) {
        LocalDate hoje = LocalDate.of(2026, 8, 10); // Segunda-feira
        AgendaClinica agenda = new AgendaClinica(hoje);

        // TODO: Processe as 4 tentativas descritas no README tratando AgendamentoInvalidoException
        // e imprima o resumo final com Locale.US.
        DayOfWeek diaHoje = hoje.getDayOfWeek();
        System.out.printf(Locale.US, "Agenda aberta em %s (%s) | Confirmadas: %d%n",
            hoje.format(FMT), diaHoje, agenda.getConfirmadas().size());
    }
}
