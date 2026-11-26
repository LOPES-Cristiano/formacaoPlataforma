import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;

class CodificadorSenha {
    private String sha256Hex(String entrada) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(entrada.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    public String codificar(String senhaPura, String salt) {
        // TODO 1: Gere o hash SHA-256 de (salt + ":" + senhaPura) usando sha256Hex(...)
        // e retorne no formato: salt + "$" + hashHex
        return senhaPura;
    }

    public boolean verificar(String senhaDigitada, String registroArmazenado) {
        // TODO 2: Valide nulos e presenca de "$". Extraia o salt antes do "$",
        // recalcule codificar(senhaDigitada, salt) e compare em tempo constante usando MessageDigest.isEqual(...)!
        return false;
    }
}

public class Exercicio16 {
    public static void main(String[] args) {
        CodificadorSenha encoder = new CodificadorSenha();

        // Ana e Bruno escolheram exatamente a mesma senha, mas possuem salts exclusivos!
        String salvoAna = encoder.codificar("Segredo@2026", "salt_ana_9f1a");
        String salvoBruno = encoder.codificar("Segredo@2026", "salt_bruno_4c8b");

        System.out.println("Senha pura aparece no banco? " + salvoAna.contains("Segredo@2026"));
        System.out.println("Mesma senha gerou hashes identicos para Ana e Bruno? " + salvoAna.equals(salvoBruno));
        System.out.println("Login Ana (senha correta): " + encoder.verificar("Segredo@2026", salvoAna));
        System.out.println("Login Ana (senha incorreta): " + encoder.verificar("ChuteErrado", salvoAna));
        System.out.println("Login Bruno (senha correta): " + encoder.verificar("Segredo@2026", salvoBruno));
    }
}
