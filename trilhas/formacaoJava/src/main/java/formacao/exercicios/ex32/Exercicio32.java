package formacao.exercicios.ex32;

public class Exercicio32 {

    public static void main(String[] args) {
        int codigoPlano = 2;
        String diaSemana = "DOM";
        String nomePlano;

        // BUG DE FALL-THROUGH: sem 'break', o case 2 cai no case 3 e depois no default!
        // TODO: 1. Refatore este switch para a sintaxe moderna com '->' (eliminando o bug!)
        switch (codigoPlano) {
            case 1:
                nomePlano = "Plano Basico";
            case 2:
                nomePlano = "Plano Profissional";
            case 3:
                nomePlano = "Plano Enterprise";
            default:
                nomePlano = "Plano Desconhecido";
        }

        // TODO: 2. Crie um switch moderno sobre 'diaSemana' agrupando dias uteis ("Suporte 08h as 18h")
        //          e "SAB", "DOM" ("Suporte Plantao 24h"), guardando em 'String janelaSuporte'

        System.out.println("Plano contratado: " + nomePlano);
        // TODO: 3. Imprima "Janela de atendimento (" + diaSemana + "): " + janelaSuporte
    }
}
