package formacao.exercicios.ex59;

public class Exercicio59 {

    static class ServidorCloud {
        private final String nome;
        private int cargaCpu;
        private int alertasCriticos;

        public ServidorCloud(String nome, int cargaInicial) {
            this.nome = nome;
            this.cargaCpu = cargaInicial;
            this.alertasCriticos = 0;
        }

        public void processarTurno(int variacao) {
            // TODO: Atualize cargaCpu limitando entre 0 e 100.
            // Se a nova cargaCpu for >= 80, incremente alertasCriticos.
        }

        public String getNome() {
            return nome;
        }

        public int getCargaCpu() {
            return cargaCpu;
        }

        public int getAlertasCriticos() {
            return alertasCriticos;
        }
    }

    public static void main(String[] args) {
        ServidorCloud servidor = new ServidorCloud("API-Pagamentos", 50);

        // TODO: Simule 5 turnos (impares: +20, pares: -10), imprimindo cada turno e o status final.
        System.out.println("Servidor criado: " + servidor.getNome() + " com CPU " + servidor.getCargaCpu() + "%");
    }
}
