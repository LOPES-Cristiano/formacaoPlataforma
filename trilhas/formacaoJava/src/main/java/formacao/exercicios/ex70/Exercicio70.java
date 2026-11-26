package formacao.exercicios.ex70;

import java.util.LinkedHashSet;
import java.util.Objects;
import java.util.Set;

public class Exercicio70 {

    static class CredencialAcesso {
        private final String codigo;
        private final String titular;

        public CredencialAcesso(String codigo, String titular) {
            this.codigo = codigo;
            this.titular = titular;
        }

        public String getCodigo() { return codigo; }
        public String getTitular() { return titular; }

        // TODO: Sobrescreva equals(Object o) e hashCode() baseando-se APENAS em 'codigo'
        // (use Objects.equals e Objects.hash) para que o Set barre codigos repetidos!
    }

    public static void main(String[] args) {
        String[] inscricoes = {
            "ana@dev.com", "bruno@dev.com", "ana@dev.com",
            "carla@dev.com", "bruno@dev.com", "diego@dev.com"
        };

        // TODO 1: Deduplique 'inscricoes' em um LinkedHashSet<String> e imprima as 3 linhas de emails.

        // TODO 2: Teste o Set<CredencialAcesso> com ("BADGE-01", "Ana"), ("BADGE-02", "Bruno")
        // e ("BADGE-01", "Ana Segunda Via") e imprima "Credenciais unicas aceitas: " + set.size().
        Set<String> exemplo = new LinkedHashSet<>();
        System.out.println("Iniciando processamento de " + inscricoes.length + " inscricoes (" + Objects.nonNull(exemplo) + ")");
    }
}
