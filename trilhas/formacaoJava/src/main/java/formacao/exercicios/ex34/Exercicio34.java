package formacao.exercicios.ex34;

import java.util.Locale;

public class Exercicio34 {

    public static void main(String[] args) {
        boolean cnpjAtivo = true;
        boolean clienteHistorico = false;
        double valorBruto = 8000.00;
        String meioPagamento = "PIX";
        String cupomInformado = "CORP10";

        // TODO: 1. Verifique 'boolean cupomValido' com curto-circuito (nao nulo, nao em branco e igual a "CORP10")
        //          e defina 'double percentualCupom' com ternario (0.10 ou 0.0)

        // TODO: 2. Use Switch Expression em 'meioPagamento' para definir 'double descontoMeio'
        //          ("PIX" -> 0.05, "BOLETO" -> 0.02, "CARTAO" -> 0.0, default -> 0.0)

        // TODO: 3. Calcule 'double valorLiquido = valorBruto * (1.0 - percentualCupom - descontoMeio)'

        // TODO: 4. Defina 'String statusPedido' com if / else if / else:
        //          - Se !cnpjAtivo ou valorLiquido <= 0: "REPROVADO"
        //          - Senao se valorLiquido > 5000.0 e !clienteHistorico: "ANALISE_MANUAL"
        //          - Senao: "APROVADO_AUTOMATICO"
        //          E imprima as 3 linhas conforme o resultado esperado!
    }
}
