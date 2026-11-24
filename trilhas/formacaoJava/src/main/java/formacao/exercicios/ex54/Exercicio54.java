package formacao.exercicios.ex54;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class Exercicio54 {

    record Funcionario(String nome, String departamento, double salario) {}

    public static void main(String[] args) {
        List<Funcionario> equipe = List.of(
            new Funcionario("Ana", "Engenharia", 9000.0),
            new Funcionario("Bruno", "Engenharia", 8000.0),
            new Funcionario("Carla", "Produto", 7200.0),
            new Funcionario("Diego", "Design", 6200.0),
            new Funcionario("Elena", "Design", 6800.0)
        );

        // TODO: Agrupe a lista em Map<String, List<Funcionario>> usando Collectors.groupingBy.
        // TODO: Percorra o mapa imprimindo os nomes e a média salarial de cada departamento.
        Map<String, List<Funcionario>> porDepto = equipe.stream()
            .collect(Collectors.groupingBy(Funcionario::departamento));
        System.out.println("Departamentos encontrados: " + porDepto.keySet());
    }
}
