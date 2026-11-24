package formacao.exercicios.ex55;

import java.time.LocalDate;
import java.time.Period;
import java.time.format.DateTimeFormatter;

public class Exercicio55 {

    public static void main(String[] args) {
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy");
        LocalDate admissao = LocalDate.of(2022, 3, 15);
        LocalDate hoje = LocalDate.now();

        // TODO: Calcule o Period entre admissao e hoje.
        // TODO: Imprima a data de admissão formatada e o tempo de casa (anos, meses e dias).
        // TODO: Calcule e exiba a data do próximo aniversário de empresa.
        Period periodo = Period.between(admissao, hoje);
        System.out.println("Admissão: " + admissao.format(fmt) + " | Anos completos: " + periodo.getYears());
    }
}
