package formacao.exercicios.ex74;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class Exercicio74 {

    static class Curso {
        private final String codigo;
        private final String titulo;
        private final int cargaHoraria;
        private final Set<String> tags = new LinkedHashSet<>();

        public Curso(String codigo, String titulo, int cargaHoraria) {
            this.codigo = codigo;
            this.titulo = titulo;
            this.cargaHoraria = cargaHoraria;
        }

        public void adicionarTag(String tag) {
            this.tags.add(tag);
        }

        public String getCodigo() { return codigo; }
        public String getTitulo() { return titulo; }
        public int getCargaHoraria() { return cargaHoraria; }
        public Set<String> getTags() { return tags; }
    }

    static class CatalogoCursos {
        private final Map<String, Curso> indice = new LinkedHashMap<>();

        public void salvar(Curso curso) {
            // TODO: Indexe o curso no mapa usando curso.getCodigo() como chave.
        }

        public Curso buscarPorCodigo(String codigo) {
            // TODO: Retorne o curso em O(1) usando o mapa.
            return null;
        }

        public List<Curso> listarPorCargaHorariaDecrescente() {
            // TODO: Crie uma ArrayList a partir de indice.values() e ordene por
            // maior cargaHoraria (reversed) e desempate por codigo (thenComparing).
            return new ArrayList<>();
        }
    }

    public static void main(String[] args) {
        CatalogoCursos catalogo = new CatalogoCursos();

        // TODO: Cadastre JV25, SQL10 e ARQ30 com suas respectivas tags,
        // consulte JV25 e COB99, e imprima o ranking conforme o README.
        Comparator<Curso> ref = Comparator.comparing(Curso::getCodigo);
        System.out.println("Catalogo inicializado (" + (catalogo != null && ref != null) + ").");
    }
}
