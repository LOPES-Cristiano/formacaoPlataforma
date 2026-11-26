import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

record CadastroFornecedorRequest(String razaoSocial, String emailContato, BigDecimal capitalSocial) {}

record ErroCampo(String campo, String mensagem) {
    @Override
    public String toString() {
        return campo + ": " + mensagem;
    }
}

class ValidadorEntrada {
    public List<ErroCampo> validar(CadastroFornecedorRequest req) {
        List<ErroCampo> erros = new ArrayList<>();
        // TODO 1 (@NotBlank): Verifique req.razaoSocial() -> adicione ErroCampo("razaoSocial", "Razao social nao pode estar em branco")

        // TODO 2 (@Email): Verifique req.emailContato() -> deve ter texto antes do '@', um '.' apos o '@' (nao na ultima posicao) e zero espacos.
        // Caso invalido -> adicione ErroCampo("emailContato", "Formato de e-mail invalido")

        // TODO 3 (@Positive): Verifique req.capitalSocial() -> nao nulo e > 0.
        // Caso invalido -> adicione ErroCampo("capitalSocial", "Capital social deve ser positivo")

        return erros;
    }

    public String processarRequisicao(CadastroFornecedorRequest req) {
        List<ErroCampo> erros = validar(req);
        if (!erros.isEmpty()) {
            return "400 BAD REQUEST: " + erros;
        }
        return "201 CREATED: Fornecedor " + req.razaoSocial().trim() + " homologado";
    }
}

public class Exercicio09 {
    public static void main(String[] args) {
        ValidadorEntrada validador = new ValidadorEntrada();

        CadastroFornecedorRequest req1 = new CadastroFornecedorRequest("   ", "email-sem-arroba", new BigDecimal("-500.00"));
        CadastroFornecedorRequest req2 = new CadastroFornecedorRequest("Alfa Tech", "contato@alfatech", new BigDecimal("10000.00"));
        CadastroFornecedorRequest req3 = new CadastroFornecedorRequest("Alfa Tech", "contato@alfatech.com.br", new BigDecimal("50000.00"));

        System.out.println("Teste 1 (tudo invalido) -> " + validador.processarRequisicao(req1));
        System.out.println("Teste 2 (email invalido) -> " + validador.processarRequisicao(req2));
        System.out.println("Teste 3 (tudo valido) -> " + validador.processarRequisicao(req3));
    }
}
