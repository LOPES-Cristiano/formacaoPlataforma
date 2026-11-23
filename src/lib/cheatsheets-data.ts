export interface CheatSheetSnippet {
  id: string;
  track: "java" | "js" | "html-css" | "web" | "linux-terminal" | "devops" | "seguranca";
  playgroundLang: "java" | "javascript" | "html" | "bash";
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
  {
    id: "java-switch-metodos",
    track: "java",
    playgroundLang: "java",
    category: "Switch & Métodos",
    title: "Switch Moderno e Métodos com Retorno",
    summary: "Estruturas switch com seta (->) e métodos static com parâmetros e retorno.",
    code: `static String nomeDia(int dia) {
    return switch (dia) {
        case 1 -> "Domingo";
        case 2 -> "Segunda-feira";
        case 3 -> "Terça-feira";
        default -> "Dia inválido";
    };
}
System.out.println(nomeDia(3));`,
  },
  {
    id: "js-switch-while-funcoes",
    track: "js",
    playgroundLang: "javascript",
    category: "Fluxo & Funções",
    title: "Switch, While e Funções com Retorno",
    summary: "Controle de fluxo com switch/break, laço while e declaração de funções reutilizáveis.",
    code: `function ehPar(n) {
  return n % 2 === 0;
}

let i = 1;
while (i <= 4) {
  console.log(i, ehPar(i) ? "par" : "ímpar");
  i++;
}`,
  },
  {
    id: "css-variaveis-media",
    track: "html-css",
    playgroundLang: "html",
    category: "Responsividade & Temas",
    title: "Variáveis CSS (:root) e Media Queries",
    summary: "Centralizar cores no :root e adaptar colunas para telas menores.",
    code: `:root {
  --cor-brand: #2563eb;
  --raio: 12px;
}

.card { border-radius: var(--raio); border: 1px solid var(--cor-brand); }

@media (max-width: 640px) {
  .grade { grid-template-columns: 1fr; }
}`,
  },
  {
    id: "web-fetch-async-await",
    track: "web",
    playgroundLang: "javascript",
    category: "APIs & Assíncrono",
    title: "Fetch API com async/await e try/catch",
    summary: "Buscar dados JSON de uma API externa tratando status HTTP e erros de rede.",
    code: `async function buscarCep(cep) {
  try {
    const res = await fetch(\`https://viacep.com.br/ws/\${cep}/json/\`);
    if (!res.ok) throw new Error("Erro HTTP " + res.status);
    const dados = await res.json();
    console.log(dados.logradouro, dados.localidade);
  } catch (erro) {
    console.error("Falha na consulta:", erro.message);
  }
}`,
  },
  {
    id: "linux-pipes-grep-awk",
    track: "linux-terminal",
    playgroundLang: "bash",
    category: "Pipes & Filtros",
    title: "Encadear grep, awk, sort e uniq -c",
    summary: "Filtrar linhas de log, extrair colunas e contar ocorrências no terminal.",
    code: `# Exemplo clássico de análise de log no Linux
grep "ERROR" app.log | awk '{print $2}' | sort | uniq -c | sort -rn`,
    runnableCode: `echo "INFO auth ok" > app.log
echo "ERROR db timeout" >> app.log
echo "ERROR api 500" >> app.log
echo "ERROR db timeout" >> app.log

grep "ERROR" app.log | awk '{print $2}' | sort | uniq -c | sort -rn`,
  },
  {
    id: "linux-chmod-permissoes",
    track: "linux-terminal",
    playgroundLang: "bash",
    category: "Permissões",
    title: "Permissões Octais com chmod e stat",
    summary: "600 para segredos/chaves SSH, 644 para configs e 755 para scripts executáveis.",
    code: `chmod 600 id_rsa      # rw------- (só dono)
chmod 644 config.yml  # rw-r--r-- (dono edita, outros leem)
chmod 755 deploy.sh   # rwxr-xr-x (executável)
stat -c "%a %A %n" id_rsa config.yml deploy.sh`,
    runnableCode: `touch id_rsa config.yml deploy.sh
chmod 600 id_rsa
chmod 644 config.yml
chmod 755 deploy.sh
stat -c "%a %A %n" id_rsa config.yml deploy.sh`,
  },
  {
    id: "devops-dockerfile-multistage",
    track: "devops",
    playgroundLang: "javascript",
    category: "Containers",
    title: "Checklist de Dockerfile para Produção",
    summary: "Imagem slim/alpine, cache de dependências, multi-stage e usuário não-root.",
    code: `FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
USER node
COPY --from=builder /app/dist ./dist
CMD ["node", "dist/server.js"]`,
  },
  {
    id: "sec-sanitizacao-xss-path",
    track: "seguranca",
    playgroundLang: "javascript",
    category: "AppSec / OWASP",
    title: "Escape de HTML (Anti-XSS) e Path Traversal",
    summary: "Neutralizar tags HTML e garantir que caminhos permaneçam dentro do diretório base.",
    code: `function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

console.log(escapeHtml('<script>alert("xss")</script>'));`,
  },
  {
    id: "sec-crypto-hash-hmac",
    track: "seguranca",
    playgroundLang: "javascript",
    category: "Criptografia",
    title: "Hash SHA-256, HMAC e timingSafeEqual",
    summary: "Assinar payloads e comparar digests sem vazar tempo de execução.",
    code: `const crypto = require("node:crypto");

const assinatura = crypto
  .createHmac("sha256", "segredo-super-forte")
  .update('{"evento":"pagamento.ok"}')
  .digest("hex");

console.log("HMAC-SHA256:", assinatura);`,
  },
];
