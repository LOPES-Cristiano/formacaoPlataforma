package formacao.exercicios.ex85;

import java.util.Map;
import java.util.Optional;

public class Exercicio85 {

    record Usuario(String login, String email, boolean ativo) {}

    static Optional<Usuario> buscarPorLogin(Map<String, Usuario> base, String login) {
        // TODO: Retorne Optional.ofNullable(base.get(login)).
        return Optional.empty();
    }

    static String obterEmailAtivoOuPadrao(Map<String, Usuario> base, String login) {
        // TODO: Encadeie buscarPorLogin -> filter(Usuario::ativo) -> map(email em maiusculas) -> orElse("SEM-EMAIL-ATIVO").
        return "";
    }

    public static void main(String[] args) {
        Map<String, Usuario> base = Map.of(
            "ana", new Usuario("ana", "ana@empresa.com", true),
            "inativo", new Usuario("inativo", "antigo@empresa.com", false)
        );

        // TODO: Imprima os testes para "ana", "inativo" e "fantasma",
        // e demonstre o orElseThrow capturando IllegalArgumentException para "fantasma".
        System.out.println("Usuarios na base: " + base.size() + " | Exemplo presente? " + buscarPorLogin(base, "ana").isPresent());
    }
}
