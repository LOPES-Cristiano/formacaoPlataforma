import java.util.HashMap;
import java.util.Map;

class UsuarioEntity {
    private final Long id;
    private final String nome;
    private final String email;
    private final String senhaHash;
    private final String role;

    public UsuarioEntity(Long id, String nome, String email, String senhaHash, String role) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.senhaHash = senhaHash;
        this.role = role;
    }

    public Long getId() { return id; }
    public String getNome() { return nome; }
    public String getEmail() { return email; }
    public String getSenhaHash() { return senhaHash; }
    public String getRole() { return role; }
}

// Contrato de entrada seguro: nao aceita 'role' nem 'id' vindos da internet!
record CriarUsuarioRequest(String nome, String email, String senhaPura) {}

// Contrato de saida seguro: expoe apenas id, nome e email!
record UsuarioResponse(Long id, String nome, String email) {}

class UsuarioService {
    private final Map<Long, UsuarioEntity> banco = new HashMap<>();
    private long sequenciaId = 0L;

    public UsuarioResponse registrarPublico(CriarUsuarioRequest req) {
        // TODO 1: Gere o novo id (++sequenciaId), normalize nome (trim) e email (trim + toLowerCase),
        // gere senhaHash como "HASH_" + req.senhaPura(), force role = "CLIENTE" e salve no mapa 'banco'.
        // TODO 2: Retorne apenas o UsuarioResponse(id, nome, email) sem expor senhaHash ou role!
        return new UsuarioResponse(0L, "TODO", "HASH_VAZADO");
    }

    public UsuarioEntity inspecionarNoBanco(Long id) {
        return banco.get(id);
    }
}

public class Exercicio06 {
    public static void main(String[] args) {
        UsuarioService service = new UsuarioService();

        CriarUsuarioRequest request = new CriarUsuarioRequest("  Marina Silva  ", "  MARINA@Email.com ", "Segredo@123");
        UsuarioResponse response = service.registrarPublico(request);

        String jsonSimulado = response.toString();
        UsuarioEntity salvoNoBanco = service.inspecionarNoBanco(1L);

        System.out.println("DTO Publico: " + jsonSimulado);
        System.out.println("Role interna protegida no banco: " + (salvoNoBanco != null ? salvoNoBanco.getRole() : "NULA"));
        System.out.println("Vazou senhaHash na resposta? " + jsonSimulado.contains("HASH_"));
    }
}
