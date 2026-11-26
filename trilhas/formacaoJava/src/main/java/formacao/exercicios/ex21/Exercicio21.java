package formacao.exercicios.ex21;

public class Exercicio21 {

    public static void main(String[] args) {
        String linguagemRecebida = new String("Java"); // Simula String vinda de API/rede (fora do Pool)
        String perfilVisitante = null;                 // Visitante anonimo sem perfil carregado

        // BUG 1: '==' compara endereco de memoria e falha para Strings fora do Pool!
        boolean linguagemValida = (linguagemRecebida == "Java");

        // BUG 2: chamar .equals() a partir de uma variavel nula lanca NullPointerException!
        // TODO: Corrija ambos os bugs abaixo usando o padrao seguro "LITERAL".equals(variavel)
        boolean acessoAdmin = perfilVisitante.equals("ADMIN");

        System.out.println("Linguagem reconhecida: " + linguagemValida);
        System.out.println("Visitante eh ADMIN: " + acessoAdmin);
    }
}
