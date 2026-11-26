package formacao.exercicios.ex82;

import java.util.List;
import java.util.Locale;
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;

public class Exercicio82 {

    public static void main(String[] args) {
        List<Double> salarios = List.of(2500.0, 4200.0, 6800.0, 3100.0, 9500.0);

        // TODO 1: Monte Predicate<Double> elegivelBonus combinando (>= 4000.0).and(<= 8000.0).
        // TODO 2: Monte Function<Double, String> calcularEFormatar com (* 1.10).andThen(String.format Locale.US).
        // TODO 3: Monte Consumer<String> exibir e processe a lista contando os aprovados.

        Predicate<Double> p = s -> s > 0;
        Function<Double, String> f = s -> String.format(Locale.US, "%.2f", s);
        Consumer<String> c = System.out::println;
        c.accept("Salarios carregados: " + salarios.size() + " (" + p.test(1.0) + ", " + f.apply(0.0) + ")");
    }
}
