package formacao.exercicios.ex39;

public class Exercicio39 {

    public static void main(String[] args) {
        Configuracao producao = new Configuracao("Producao", 8080, false);

        // BUG DE REFERENCIA (ALIASING): nao cria novo objeto na Heap, apenas copia o ponteiro!
        // TODO: 2. Troque a linha abaixo para criar uma copia independente na Heap usando novo construtor
        Configuracao homologacao = producao;

        homologacao.ambiente = "Homologacao";
        homologacao.porta = 8081;
        homologacao.modoDebug = true;

        System.out.println("Servidor 1: " + producao.resumo());
        System.out.println("Servidor 2: " + homologacao.resumo());
    }
}

class Configuracao {
    String ambiente;
    int porta;
    boolean modoDebug;

    Configuracao(String ambiente, int porta, boolean modoDebug) {
        this.ambiente = ambiente;
        this.porta = porta;
        this.modoDebug = modoDebug;
    }

    // TODO: 1. Adicione um construtor de copia Configuracao(Configuracao original)

    String resumo() {
        return ambiente + " | Porta: " + porta + " | Debug: " + modoDebug;
    }
}
