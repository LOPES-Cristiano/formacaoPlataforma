export interface CheatSheetSnippet {
  id: string;
  track: "java" | "js" | "html-css" | "web";
  playgroundLang: "java" | "javascript" | "html";
  category: string;
  title: string;
  summary: string;
  code: string;
  runnableCode?: string;
}

export const CHEATSHEETS: CheatSheetSnippet[] = [
  {
    id: "java-tipos-print",
    track: "java",
    playgroundLang: "java",
    category: "Fundamentos",
    title: "Variáveis Primitivas, String e Impressão",
    summary: "Declaração de tipos básicos e formatação com println / printf.",
    code: `String nome = "Ana";
int idade = 22;
double altura = 1.68;
boolean ativo = true;

System.out.println("Nome: " + nome);
System.out.printf("Idade: %d | Altura: %.2f%n", idade, altura);`,
    runnableCode: `public class Main {
    public static void main(String[] args) {
        String nome = "Ana";
        int idade = 22;
        double altura = 1.68;
        boolean ativo = true;

        System.out.println("Nome: " + nome + " | Ativo: " + ativo);
        System.out.printf("Idade: %d | Altura: %.2f%n", idade, altura);
    }
}`,
  },
  {
    id: "java-condicionais-loops",
    track: "java",
    playgroundLang: "java",
    category: "Controle de Fluxo",
    title: "If / Else, Operador % e Laço For",
    summary: "Verificação de par/ímpar e repetição controlada.",
    code: `for (int i = 1; i <= 5; i++) {
    if (i % 2 == 0) {
        System.out.println(i + " é par");
    } else {
        System.out.println(i + " é ímpar");
    }
}`,
    runnableCode: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (i % 2 == 0) {
                System.out.println(i + " é par");
            } else {
                System.out.println(i + " é ímpar");
            }
        }
    }
}`,
  },
  {
    id: "java-listas-streams",
    track: "java",
    playgroundLang: "java",
    category: "Coleções & Streams",
    title: "List, ArrayList e Filtro com Stream",
    summary: "Criar listas dinâmicas, percorrer e filtrar dados em Java 25.",
    code: `var nomes = new java.util.ArrayList<String>();
nomes.add("Java");
nomes.add("Spring");
nomes.add("JS");

nomes.stream()
     .filter(n -> n.length() >= 4)
     .forEach(System.out::println);`,
    runnableCode: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        var nomes = new ArrayList<String>();
        nomes.add("Java 25");
        nomes.add("Spring");
        nomes.add("JS");

        nomes.stream()
             .filter(n -> n.length() >= 4)
             .forEach(System.out::println);
    }
}`,
  },
  {
    id: "java-records-poo",
    track: "java",
    playgroundLang: "java",
    category: "POO Moderna",
    title: "Classes, Construtores e Records",
    summary: "Modelagem enxuta de dados imutáveis com record no Java moderno.",
    code: `public record Produto(String nome, double preco) {
    public double comDesconto(double percentual) {
        return preco * (1 - percentual / 100.0);
    }
}`,
    runnableCode: `public class Main {
    public record Produto(String nome, double preco) {
        public double comDesconto(double percentual) {
            return preco * (1 - percentual / 100.0);
        }
    }

    public static void main(String[] args) {
        var p = new Produto("Teclado Mecânico", 350.0);
        System.out.printf("%s com 10%% off: R$ %.2f%n", p.nome(), p.comDesconto(10));
    }
}`,
  },
  {
    id: "js-variaveis-template",
    track: "js",
    playgroundLang: "javascript",
    category: "Fundamentos",
    title: "const, let e Template Literals",
    summary: "Declaração de variáveis modernas e interpolação de strings com crases (`).",
    code: `const curso = "Formação Dev";
let concluidos = 5;
concluidos += 1;

console.log(\`Curso: \${curso} | Concluídos: \${concluidos}\`);`,
  },
  {
    id: "js-arrays-map-filter-reduce",
    track: "js",
    playgroundLang: "javascript",
    category: "Arrays",
    title: "map, filter e reduce na Prática",
    summary: "Transformar, filtrar e somar coleções sem mutar o array original.",
    code: `const notas = [6.5, 8.0, 9.5, 5.0];

const aprovadas = notas.filter((n) => n >= 7);
const dobradas = aprovadas.map((n) => n * 2);
const soma = notas.reduce((acc, n) => acc + n, 0);

console.log({ aprovadas, dobradas, media: soma / notas.length });`,
  },
  {
    id: "js-objetos-destructuring",
    track: "js",
    playgroundLang: "javascript",
    category: "Objetos & Funções",
    title: "Arrow Functions e Desestruturação",
    summary: "Extrair propriedades de objetos de forma limpa e legível.",
    code: `const aluno = { nome: "Marina", trilha: "JS", xp: 150 };

const resumir = ({ nome, trilha, xp }) => \`\${nome} está na trilha \${trilha} com \${xp} XP\`;
console.log(resumir(aluno));`,
  },
  {
    id: "css-flexbox-centralizar",
    track: "html-css",
    playgroundLang: "html",
    category: "Layout CSS",
    title: "Flexbox: Alinhamento Horizontal e Vertical",
    summary: "Propriedades essenciais do container flexível.",
    code: `.container {
  display: flex;
  justify-content: space-between; /* eixo principal */
  align-items: center;            /* eixo cruzado */
  gap: 16px;
  flex-wrap: wrap;
}`,
    runnableCode: `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px;background:#eef2ff;border-radius:12px;font-family:sans-serif">
  <strong>Logo</strong>
  <nav style="display:flex;gap:10px"><span>Trilhas</span><span>Ranking</span></nav>
</div>`,
  },
  {
    id: "css-grid-responsivo",
    track: "html-css",
    playgroundLang: "html",
    category: "CSS Grid",
    title: "Grid Responsivo Automático (auto-fit + minmax)",
    summary: "Cria colunas responsivas sem precisar de várias media queries.",
    code: `.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}`,
    runnableCode: `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px;font-family:sans-serif">
  <div style="padding:16px;background:#e0e7ff;border-radius:10px">Card 1</div>
  <div style="padding:16px;background:#e0e7ff;border-radius:10px">Card 2</div>
  <div style="padding:16px;background:#e0e7ff;border-radius:10px">Card 3</div>
</div>`,
  },
  {
    id: "web-dom-eventos",
    track: "web",
    playgroundLang: "html",
    category: "DOM & Eventos",
    title: "querySelector, textContent e addEventListener",
    summary: "Selecionar elementos da página e reagir a cliques ou envios de formulário.",
    code: `const titulo = document.querySelector("#titulo");
const botao = document.querySelector("#acao");

botao.addEventListener("click", () => {
  titulo.textContent = "Texto atualizado via DOM!";
  titulo.classList.toggle("destaque");
});`,
    runnableCode: `<div style="font-family:sans-serif;padding:16px">
  <h2 id="titulo">Clique no botão abaixo</h2>
  <button id="acao" style="padding:8px 14px;cursor:pointer">Atualizar DOM</button>
</div>
<script>
  document.querySelector("#acao").addEventListener("click", () => {
    document.querySelector("#titulo").textContent = "DOM atualizado com sucesso!";
  });
</script>`,
  },
  {
    id: "web-localstorage-json",
    track: "web",
    playgroundLang: "javascript",
    category: "Persistência",
    title: "Salvar e Ler Objetos com JSON",
    summary: "Serialização segura com JSON.stringify e JSON.parse.",
    code: `const tarefas = [{ id: 1, texto: "Estudar DOM", concluida: true }];

// Serializar para string JSON
const textoJson = JSON.stringify(tarefas);

// Converter de volta para array/objeto
const recuperadas = JSON.parse(textoJson);
console.log("Recuperadas:", recuperadas);`,
  },
];
