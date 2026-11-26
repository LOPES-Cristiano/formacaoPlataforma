import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

class FiltroJwt {
    private final String segredoServidor;

    public FiltroJwt(String segredoServidor) {
        this.segredoServidor = segredoServidor;
    }

    public String codificarUrl(String texto) {
        return Base64.getUrlEncoder().withoutPadding().encodeToString(texto.getBytes(StandardCharsets.UTF_8));
    }

    public String decodificarUrl(String base64Url) {
        return new String(Base64.getUrlDecoder().decode(base64Url), StandardCharsets.UTF_8);
    }

    public String assinarHmac(String conteudo) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(segredoServidor.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] bytes = mac.doFinal(conteudo.getBytes(StandardCharsets.UTF_8));
            return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }

    public String emitirToken(String sub, String role, long expEpoch) {
        String header = codificarUrl("alg=HS256;typ=JWT");
        String payload = codificarUrl("sub=" + sub + ";role=" + role + ";exp=" + expEpoch);
        String signature = assinarHmac(header + "." + payload);
        return header + "." + payload + "." + signature;
    }

    public String extrairCampo(String payloadDecodificado, String chave) {
        for (String par : payloadDecodificado.split(";")) {
            String[] kv = par.split("=", 2);
            if (kv.length == 2 && kv[0].equals(chave)) {
                return kv[1];
            }
        }
        return "";
    }

    public String autenticar(String authHeader, long agoraEpoch) {
        // TODO 1: Verifique se authHeader comeca com "Bearer " -> senao "401 UNAUTHORIZED | Header Bearer ausente"
        // TODO 2: Separe em 3 partes por "\\." -> se length != 3, "401 UNAUTHORIZED | Estrutura JWT invalida"
        // TODO 3: Recalcule assinarHmac(partes[0] + "." + partes[1]) e compare com partes[2] via MessageDigest.isEqual
        //         -> se falso, "401 UNAUTHORIZED | Assinatura invalida (token adulterado)"
        // TODO 4: Decodifique partes[1], verifique agoraEpoch >= exp ("401 UNAUTHORIZED | Token expirado")
        //         -> se valido, retorne "200 OK | sub=" + sub + " | role=" + role
        return "TODO";
    }
}

public class Exercicio17 {
    public static void main(String[] args) {
        FiltroJwt jwt = new FiltroJwt("ChaveUltraSecretaDoServidorSpring2026!");
        long agora = 1_700_000_000L;

        String tokenValido = jwt.emitirToken("marina", "CLIENTE", agora + 3600);

        // Simulacao de ataque: invasor troca payload para role=ADMIN mantendo a assinatura antiga
        String[] partes = tokenValido.split("\\.");
        String payloadAdulterado = jwt.codificarUrl("sub=marina;role=ADMIN;exp=" + (agora + 3600));
        String tokenFraudado = partes[0] + "." + payloadAdulterado + "." + partes[2];

        String tokenExpirado = jwt.emitirToken("marina", "CLIENTE", agora - 10);

        System.out.println("Token integro  -> " + jwt.autenticar("Bearer " + tokenValido, agora));
        System.out.println("Token fraudado -> " + jwt.autenticar("Bearer " + tokenFraudado, agora));
        System.out.println("Token expirado -> " + jwt.autenticar("Bearer " + tokenExpirado, agora));
        System.out.println("Sem Bearer     -> " + jwt.autenticar(tokenValido, agora));
    }
}
