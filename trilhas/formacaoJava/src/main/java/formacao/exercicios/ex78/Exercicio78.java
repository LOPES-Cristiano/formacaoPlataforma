package formacao.exercicios.ex78;

import java.time.LocalDate;
import java.time.Period;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

public class Exercicio78 {

    public static void main(String[] args) {
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy");

        // TODO: Crie contratacao ("15/03/2024"), referencia (2026-06-25) e renovacao (+6 meses e +10 dias).
        // Calcule Period.between e ChronoUnit.DAYS.between e imprima as 4 linhas.
        LocalDate exemplo = LocalDate.of(2026, 1, 1);
        Period p = Period.ZERO;
        long d = ChronoUnit.DAYS.between(exemplo, exemplo);
        System.out.println("Formato base: " + exemplo.format(fmt) + " (" + p.getDays() + "/" + d + ")");
    }
}
