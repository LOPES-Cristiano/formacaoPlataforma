import java.util.Set;

public class Exercicio08 {
    static String autorizarAdmin(Set<String> roles) {
        return roles.contains("ROLE_ADMIN") ? "200 OK" : "403 FORBIDDEN";
    }

    public static void main(String[] args) {
        System.out.println("USER -> " + autorizarAdmin(Set.of("ROLE_USER")));
        System.out.println("ADMIN -> " + autorizarAdmin(Set.of("ROLE_USER", "ROLE_ADMIN")));
    }
}
