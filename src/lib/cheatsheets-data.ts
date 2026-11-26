export interface CheatSheetSnippet {
  id: string;
  track:
    | "introducao"
    | "git-github"
    | "http-apis"
    | "spring-boot"
    | "react-nextjs"
    | "java"
    | "js"
    | "html-css"
    | "css-avancado"
    | "web"
    | "mysql"
    | "postgresql"
    | "oracle"
    | "linux-terminal"
    | "devops"
    | "seguranca"
    | "system-design";
  playgroundLang: "java" | "javascript" | "html" | "bash" | "sql";
  category: string;
  title: string;
  summary: string;
  code: string;
  runnableCode?: string;
  runnableCss?: string;
  runnableJs?: string;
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
    runnableCode: `<header class="container">
  <strong>Formação Dev</strong>
  <nav class="menu">
    <a href="#">Trilhas</a>
    <a href="#">Playground</a>
    <a href="#">Cola Dev</a>
  </nav>
</header>`,
    runnableCss: `.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px 20px;
  background: #eef2ff;
  border: 1px solid #c7d2fe;
  border-radius: 12px;
  font-family: system-ui, sans-serif;
}

.menu {
  display: flex;
  gap: 14px;
}

.menu a {
  color: #3730a3;
  font-weight: 600;
  text-decoration: none;
}`,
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
    runnableCode: `<section class="galeria">
  <article class="item">Card 1</article>
  <article class="item">Card 2</article>
  <article class="item">Card 3</article>
  <article class="item">Card 4</article>
</section>`,
    runnableCss: `.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 16px;
  padding: 16px;
  font-family: system-ui, sans-serif;
}

.item {
  padding: 20px;
  background: #e0e7ff;
  border: 1px solid #a5b4fc;
  border-radius: 12px;
  font-weight: 600;
  text-align: center;
}`,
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
    runnableCode: `<main class="box">
  <h2 id="titulo">Clique no botão abaixo</h2>
  <button id="acao" type="button">Atualizar DOM</button>
</main>`,
    runnableCss: `.box {
  font-family: system-ui, sans-serif;
  padding: 24px;
}

.destaque {
  color: #2563eb;
}

button {
  padding: 10px 16px;
  border-radius: 8px;
  border: 0;
  background: #2563eb;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}`,
    runnableJs: `const titulo = document.querySelector("#titulo");
const botao = document.querySelector("#acao");

botao?.addEventListener("click", () => {
  if (!titulo) return;
  titulo.textContent = "DOM atualizado com sucesso!";
  titulo.classList.toggle("destaque");
});`,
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
    runnableCode: `public class Main {
    static String nomeDia(int dia) {
        return switch (dia) {
            case 1 -> "Domingo";
            case 2 -> "Segunda-feira";
            case 3 -> "Terça-feira";
            default -> "Dia inválido";
        };
    }

    public static void main(String[] args) {
        System.out.println(nomeDia(3));
        System.out.println(nomeDia(9));
    }
}`,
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
    runnableCode: `<section class="grade">
  <article class="card">
    <h3>Card 1</h3>
    <p>Estilizado com variáveis do :root.</p>
  </article>
  <article class="card">
    <h3>Card 2</h3>
    <p>Redimensione a janela para testar a media query.</p>
  </article>
</section>`,
    runnableCss: `:root {
  --cor-brand: #2563eb;
  --raio: 12px;
}

body {
  font-family: system-ui, sans-serif;
  padding: 20px;
}

.grade {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.card {
  border-radius: var(--raio);
  border: 2px solid var(--cor-brand);
  padding: 16px;
  background: #eff6ff;
}

@media (max-width: 640px) {
  .grade {
    grid-template-columns: 1fr;
  }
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
  {
    id: "sd-contas-guardanapo",
    track: "system-design",
    playgroundLang: "javascript",
    category: "Capacidade",
    title: "Contas de Guardanapo (Back-of-the-Envelope)",
    summary: "Fórmulas rápidas para converter DAU em req/s médio, pico (3x) e número de servidores.",
    code: `const dau = 10_000_000;
const reqPorDia = dau * 20;
const mediaRps = Math.round(reqPorDia / 86_400);
const picoRps = mediaRps * 3;
const servidores = Math.ceil((picoRps / 1000) * 1.3);

console.log({ mediaRps, picoRps, servidores });`,
  },
  {
    id: "sd-resiliencia-padroes",
    track: "system-design",
    playgroundLang: "javascript",
    category: "Resiliência",
    title: "Cache-Aside, Token Bucket e Circuit Breaker",
    summary: "Checklist rápido dos 3 padrões essenciais para proteger APIs e bancos em produção.",
    code: `// 1. Cache-Aside: lê Redis -> se MISS, lê DB e grava com TTL + jitter
// 2. Token Bucket: limita rajadas na borda e retorna HTTP 429 + Retry-After
// 3. Circuit Breaker: CLOSED -> OPEN (fail-fast) -> HALF_OPEN (sonda)
console.log("Proteja a borda, cacheie o quente e isole falhas!");`,
  },
  // ── MYSQL ───────────────────────────────────────────────────────────────────
  {
    id: "mysql-select-filtros-limit",
    track: "mysql",
    playgroundLang: "sql",
    category: "Consultas & Filtros",
    title: "SELECT, WHERE, LIKE, IN e Paginação (LIMIT)",
    summary: "Filtrar registros com múltiplos critérios, ordenar e limitar resultados no MySQL.",
    code: `SELECT id, nome, categoria, preco
FROM produtos
WHERE ativo = 1
  AND categoria IN ('Notebooks', 'Monitores')
  AND preco BETWEEN 800 AND 5000
  AND nome LIKE '%Pro%'
ORDER BY preco DESC
LIMIT 10 OFFSET 0;`,
  },
  {
    id: "mysql-joins-group-having",
    track: "mysql",
    playgroundLang: "sql",
    category: "JOINs & Agregações",
    title: "INNER/LEFT JOIN com GROUP BY e HAVING",
    summary: "Cruzar clientes e pedidos para calcular faturamento e filtrar grupos agregados.",
    code: `SELECT c.nome,
       COUNT(p.id) AS qtd_pedidos,
       COALESCE(SUM(p.valor_total), 0) AS total_gasto
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
GROUP BY c.id, c.nome
HAVING total_gasto >= 500
ORDER BY total_gasto DESC;`,
    runnableCode: `SELECT c.nome,
       COUNT(p.id) AS qtd_pedidos,
       COALESCE(SUM(p.total), 0) AS total_gasto
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
GROUP BY c.id, c.nome
HAVING total_gasto >= 500
ORDER BY total_gasto DESC;`,
  },
  {
    id: "mysql-ddl-chaves-indices",
    track: "mysql",
    playgroundLang: "sql",
    category: "Modelagem & Índices",
    title: "CREATE TABLE com FK, CHECK e Índice Composto",
    summary: "Definir tabelas normalizadas com integridade referencial e índice para consultas rápidas.",
    code: `CREATE TABLE pedidos (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  cliente_id BIGINT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'ABERTO',
  valor_total DECIMAL(10,2) NOT NULL CHECK (valor_total >= 0),
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pedidos_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id),
  INDEX idx_pedidos_cliente_status (cliente_id, status)
);`,
  },
  {
    id: "mysql-transacao-explain",
    track: "mysql",
    playgroundLang: "sql",
    category: "Transações & Tuning",
    title: "Transação ACID e Análise de Plano com EXPLAIN",
    summary: "Executar atualizações atômicas com COMMIT/ROLLBACK e inspecionar uso de índices.",
    code: `START TRANSACTION;
UPDATE contas SET saldo = saldo - 200.00 WHERE id = 1 AND saldo >= 200.00;
UPDATE contas SET saldo = saldo + 200.00 WHERE id = 2;
COMMIT;

EXPLAIN SELECT id, valor_total FROM pedidos WHERE cliente_id = 42 AND status = 'PAGO';`,
  },
  // ── POSTGRESQL ──────────────────────────────────────────────────────────────
  {
    id: "pg-cte-window-functions",
    track: "postgresql",
    playgroundLang: "sql",
    category: "CTEs & Analytics",
    title: "CTE (WITH) + Window Functions (RANK, LAG, SUM OVER)",
    summary: "Calcular ranking por categoria e variação mensal sem colapsar as linhas.",
    code: `WITH vendas_mensais AS (
  SELECT date_trunc('month', criado_em)::date AS mes,
         SUM(valor_total) AS receita
  FROM pedidos
  GROUP BY 1
)
SELECT mes,
       receita,
       LAG(receita) OVER (ORDER BY mes) AS receita_anterior,
       SUM(receita) OVER (ORDER BY mes) AS acumulado
FROM vendas_mensais;`,
  },
  {
    id: "pg-jsonb-operadores-gin",
    track: "postgresql",
    playgroundLang: "sql",
    category: "JSONB & Índices",
    title: "Consultas JSONB (->, ->>, @>) com Índice GIN",
    summary: "Extrair campos de documentos JSONB e filtrar estruturas aninhadas em alta velocidade.",
    code: `CREATE INDEX idx_eventos_payload_gin ON eventos USING GIN (payload);

SELECT id,
       payload->>'tipo' AS tipo_evento,
       (payload->'meta'->>'latencia_ms')::int AS latencia
FROM eventos
WHERE payload @> '{"plano": "enterprise", "ativo": true}';`,
  },
  {
    id: "pg-upsert-returning",
    track: "postgresql",
    playgroundLang: "sql",
    category: "DML Avançado",
    title: "Upsert Idempotente (ON CONFLICT) com RETURNING",
    summary: "Inserir ou atualizar em um único comando atômico e retornar o registro gravado.",
    code: `INSERT INTO estoque (produto_id, quantidade)
VALUES (101, 15)
ON CONFLICT (produto_id)
DO UPDATE SET quantidade = estoque.quantidade + EXCLUDED.quantidade
RETURNING produto_id, quantidade;`,
  },
  {
    id: "pg-fts-explain-analyze",
    track: "postgresql",
    playgroundLang: "sql",
    category: "Busca & Performance",
    title: "Full-Text Search (tsvector) e EXPLAIN ANALYZE",
    summary: "Pesquisar textos em português com ranking de relevância e medir custo real da query.",
    code: `SELECT titulo,
       ts_rank(to_tsvector('portuguese', corpo), plainto_tsquery('portuguese', 'indice composto')) AS score
FROM artigos
WHERE to_tsvector('portuguese', corpo) @@ plainto_tsquery('portuguese', 'indice composto')
ORDER BY score DESC;

EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM pedidos WHERE cliente_id = 10;`,
  },
  // ── ORACLE ──────────────────────────────────────────────────────────────────
  {
    id: "oracle-dual-nvl-fetch",
    track: "oracle",
    playgroundLang: "sql",
    category: "Fundamentos Oracle",
    title: "DUAL, NVL/COALESCE, SYSDATE e FETCH FIRST",
    summary: "Expressões idiomáticas do Oracle SQL para nulos, datas e paginação ANSI.",
    code: `SELECT SYSDATE AS agora,
       TO_CHAR(SYSDATE, 'DD/MM/YYYY HH24:MI') AS formatada
FROM DUAL;

SELECT nome, salario + NVL(comissao, 0) AS total
FROM funcionarios
ORDER BY total DESC
FETCH FIRST 5 ROWS ONLY;`,
  },
  {
    id: "oracle-analiticas-listagg",
    track: "oracle",
    playgroundLang: "sql",
    category: "Funções Analíticas",
    title: "DENSE_RANK, SUM OVER e LISTAGG no Oracle",
    summary: "Ranking por departamento, saldo acumulado e concatenação ordenada de strings.",
    code: `SELECT departamento_id,
       nome,
       salario,
       DENSE_RANK() OVER (PARTITION BY departamento_id ORDER BY salario DESC) AS pos,
       SUM(salario) OVER (PARTITION BY departamento_id ORDER BY id) AS folha_acumulada
FROM funcionarios;

SELECT departamento_id,
       LISTAGG(nome, ', ') WITHIN GROUP (ORDER BY nome) AS equipe
FROM funcionarios
GROUP BY departamento_id;`,
  },
  {
    id: "oracle-sequence-merge",
    track: "oracle",
    playgroundLang: "sql",
    category: "DDL & Carga Incremental",
    title: "SEQUENCE (NEXTVAL) e MERGE INTO (Upsert)",
    summary: "Gerar chaves primárias com sequence e sincronizar tabelas com MERGE.",
    code: `CREATE SEQUENCE seq_pedidos START WITH 1 INCREMENT BY 1 NOCACHE;

MERGE INTO clientes dest
USING staging_clientes src ON (dest.cpf = src.cpf)
WHEN MATCHED THEN
  UPDATE SET dest.nome = src.nome, dest.atualizado_em = SYSTIMESTAMP
WHEN NOT MATCHED THEN
  INSERT (id, cpf, nome) VALUES (seq_pedidos.NEXTVAL, src.cpf, src.nome);`,
  },
  {
    id: "oracle-plsql-bloco-excecao",
    track: "oracle",
    playgroundLang: "sql",
    category: "PL/SQL",
    title: "Bloco PL/SQL com %TYPE, Cursor e EXCEPTION",
    summary: "Estrutura padrão de rotina corporativa em PL/SQL com tratamento de NO_DATA_FOUND.",
    code: `DECLARE
  v_salario funcionarios.salario%TYPE;
BEGIN
  SELECT salario INTO v_salario
  FROM funcionarios
  WHERE id = 10;

  DBMS_OUTPUT.PUT_LINE('Salário encontrado: ' || v_salario);
EXCEPTION
  WHEN NO_DATA_FOUND THEN
    DBMS_OUTPUT.PUT_LINE('Funcionário não localizado.');
END;
/`,
  },
  {
    id: "intro-arquitetura-logica",
    track: "introducao",
    playgroundLang: "javascript",
    category: "Etapa 0 — Fundamentos",
    title: "Mapa Mental: Entrada → Processamento → Saída e Camadas Web",
    summary: "Fluxo básico de qualquer algoritmo e divisão entre Frontend, Backend e Banco de Dados.",
    code: `// 1. Entrada → Processamento → Saída
const valorCompra = 100;
const desconto = valorCompra >= 100 ? valorCompra * 0.10 : 0;
const valorFinal = valorCompra - desconto;
console.log("Final: R$", valorFinal.toFixed(2));

// 2. Camadas de um Sistema Web
// Frontend (Navegador)  → Interface, botões, formulários
// Backend  (Servidor)   → Regras de negócio, autenticação, segurança
// Banco    (Persistência) → Armazenamento durável (PostgreSQL, MySQL, Oracle)`,
  },
  {
    id: "git-comandos-essenciais",
    track: "git-github",
    playgroundLang: "bash",
    category: "Versionamento",
    title: "Fluxo Diário de Git (Branches, Stash, Revert e Tags)",
    summary: "Comandos essenciais para trabalhar com segurança em equipe sem reescrever histórico publicado.",
    code: `# Iniciar, preparar e commitar
git status
git add .
git commit -m "feat: adiciona filtro de busca"

# Trabalhar em branch isolada
git switch -c feat/nova-tela
git fetch origin
git pull origin main

# Guardar trabalho temporário e desfazer com segurança
git stash && git stash pop
git revert <hash-do-commit>

# Marcar release
git tag -a v1.0.0 -m "Primeira versão"`,
  },
  {
    id: "http-rest-status-headers",
    track: "http-apis",
    playgroundLang: "javascript",
    category: "APIs REST",
    title: "Métodos HTTP, Status Codes e Requisição com Fetch + JWT",
    summary: "Referência rápida de verbos REST, códigos 2xx/4xx/5xx e consumo autenticado via fetch.",
    code: `// Status mais comuns:
// 200 OK | 201 Created | 204 No Content
// 400 Bad Request | 401 Unauthorized | 403 Forbidden | 404 Not Found | 429 Too Many Requests
// 500 Internal Server Error | 502 Bad Gateway

const res = await fetch("https://api.exemplo.com/v1/pedidos?page=1&limit=20", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer SEU_TOKEN_JWT",
  },
  body: JSON.stringify({ produtoId: 10, quantidade: 2 }),
});

if (!res.ok) throw new Error("Erro HTTP " + res.status);
const pedido = await res.json();`,
  },
  {
    id: "spring-controller-dto-validation",
    track: "spring-boot",
    playgroundLang: "java",
    category: "REST & Validação",
    title: "Controller REST + Record DTO + Bean Validation + @Transactional",
    summary: "Padrão moderno em Java 25 e Spring Boot com injeção por construtor e DTO imutável.",
    code: `public record CriarProdutoDTO(
    @NotBlank String nome,
    @Positive BigDecimal preco
) {}

@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {
    private final ProdutoService service;

    public ProdutoController(ProdutoService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<ProdutoResponse> criar(@Valid @RequestBody CriarProdutoDTO dto) {
        return ResponseEntity.status(201).body(service.criar(dto));
    }
}`,
  },
  {
    id: "spring-exception-handler",
    track: "spring-boot",
    playgroundLang: "java",
    category: "Resiliência",
    title: "Tratamento Global de Erros com @RestControllerAdvice",
    summary: "Mapeamento centralizado de exceções de domínio para respostas HTTP padronizadas.",
    code: `@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(RecursoNaoEncontradoException.class)
    public ResponseEntity<Map<String, String>> handleNotFound(RecursoNaoEncontradoException ex) {
        return ResponseEntity.status(404).body(Map.of("erro", ex.getMessage()));
    }

    @ExceptionHandler(IllegalStateException.class)
    public ResponseEntity<Map<String, String>> handleConflict(IllegalStateException ex) {
        return ResponseEntity.status(409).body(Map.of("erro", ex.getMessage()));
    }
}`,
  },
  {
    id: "react-next-hooks-app-router",
    track: "react-nextjs",
    playgroundLang: "javascript",
    category: "React & Next.js",
    title: "Estado Imutável, Hooks e Server vs Client Components",
    summary: "Boas práticas de estado imutável no React 19 e separação de responsabilidades no Next.js App Router.",
    code: `"use client"; // Use apenas quando precisar de estado, eventos ou browser APIs
import { useState, useEffect } from "react";

interface Tarefa { id: number; titulo: string; feita: boolean; }

export function ListaTarefas() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);

  useEffect(() => {
    // Executa uma vez na montagem
  }, []);

  function adicionar(titulo: string) {
    // Atualização imutável (nunca faça tarefas.push)
    setTarefas((prev) => [...prev, { id: Date.now(), titulo, feita: false }]);
  }

  return <ul>{tarefas.map((t) => <li key={t.id}>{t.titulo}</li>)}</ul>;
}`,
  },
  {
    id: "cssadv-shorthands-sombras-bordas",
    track: "css-avancado",
    playgroundLang: "html",
    category: "Shorthands & Visuais",
    title: "Shorthands Multi-Valor: margin, border-radius Elíptico e box-shadow",
    summary: "Cola rápida da regra TRouBLe (1 a 4 valores), barra '/' no border-radius e sombras realistas em camadas.",
    code: `/* margin / padding (TRouBLe: Top Right Bottom Left) */
.box {
  margin: 0 auto 24px;               /* topo | laterais | baixo */
  padding: 12px 24px 16px 20px;      /* topo | dir | baixo | esq */
  padding-inline: 24px;              /* esq + dir (lógico) */
  margin-block: 16px;                /* topo + baixo (lógico) */

  /* border-radius elíptico (horizontais / verticais) */
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;

  /* box-shadow multi-camada: [inset] x y blur spread cor */
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 4px 12px -2px rgba(0, 0, 0, 0.35),
    0 20px 40px -12px rgba(56, 189, 248, 0.25);
}`,
    runnableCode: `<main class="stage">
  <div class="box">
    <h2>Forma Orgânica + Sombra em Camadas</h2>
    <p>Edite os valores na aba <strong>style.css</strong> e veja a mudança em tempo real.</p>
  </div>
</main>`,
    runnableCss: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0f172a;
  color: #f8fafc;
  font-family: system-ui, sans-serif;
}

.box {
  max-width: 320px;
  margin: 0 auto 24px;
  padding: 24px;
  padding-inline: 28px;
  background: linear-gradient(135deg, #1e293b, #0f172a);
  border: 1px solid rgba(56, 189, 248, 0.35);
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    0 4px 12px -2px rgba(0, 0, 0, 0.45),
    0 20px 40px -12px rgba(56, 189, 248, 0.3);
}`,
  },
  {
    id: "cssadv-nesting-has-animacoes",
    track: "css-avancado",
    playgroundLang: "html",
    category: "CSS Moderno & Animações",
    title: "CSS Nesting (&), :has(), @container, Stagger e prefers-reduced-motion",
    summary: "Padrões modernos de interatividade 100% CSS, animações 60fps e acessibilidade.",
    code: `.card {
  container-type: inline-size;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);

  &:hover { transform: translateY(-6px); }
  &:has(input:checked) { border-color: #38bdf8; }
}

/* Entrada escalonada (stagger) */
.item {
  animation: entrar 0.45s ease both;
  animation-delay: calc(var(--i) * 100ms);
}

/* Acessibilidade de movimento */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
    runnableCode: `<main class="grid">
  <label class="card item" style="--i: 0">
    <input type="checkbox" />
    <span>Passe o mouse ou marque para ativar <code>:has()</code></span>
  </label>
  <label class="card item" style="--i: 1">
    <input type="checkbox" checked />
    <span>Card já marcado com borda destacada!</span>
  </label>
</main>`,
    runnableCss: `body {
  margin: 0;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #f8fafc;
  color: #0f172a;
}

.grid {
  display: grid;
  gap: 14px;
  max-width: 420px;
}

.card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border-radius: 12px;
  border: 2px solid #cbd5e1;
  background: #ffffff;
  cursor: pointer;
  container-type: inline-size;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.2s;

  &:hover { transform: translateY(-4px); }
  &:has(input:checked) {
    border-color: #2563eb;
    background: #eff6ff;
  }
}

@keyframes entrar {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.item {
  animation: entrar 0.45s ease both;
  animation-delay: calc(var(--i) * 100ms);
}`,
  },
  {
    id: "java-primitivos-wrappers-pegadinhas",
    track: "java",
    playgroundLang: "java",
    category: "Fundamentos & Memória",
    title: "Os 8 Primitivos vs Wrappers, Integer Cache e BigDecimal",
    summary: "Tabela mental de tamanhos na Stack, autoboxing na Heap e como escapar das pegadinhas clássicas do Java.",
    code: `// 8 Primitivos (Stack, nunca null):
// byte (8b), short (16b), int (32b), long (64b, L)
// float (32b, f), double (64b), char ('A'), boolean (true/false)

long id = 9_500_000_000L;
double divisaoReal = 5.0 / 2; // 2.5 (5 / 2 daria 2!)

// Wrappers (Heap, aceitam null -> compare SEMPRE com .equals()):
Integer x = 128, y = 128;
boolean igual = x.equals(y); // true (x == y daria false fora de -128..127!)

// Unboxing seguro contra NullPointerException:
Integer desconto = null;
int descSeguro = (desconto != null) ? desconto : 0;

// Dinheiro exato (nunca new BigDecimal(0.1)):
BigDecimal total = new BigDecimal("0.10").add(new BigDecimal("0.20")); // 0.30`,
    runnableCode: `import java.math.BigDecimal;

public class Main {
    public static void main(String[] args) {
        long id = 9_500_000_000L;
        double divisaoReal = 5.0 / 2;

        Integer x = 128, y = 128;
        System.out.println("id: " + id);
        System.out.println("5.0 / 2 = " + divisaoReal);
        System.out.println("128 == 128 -> " + (x == y) + " | .equals() -> " + x.equals(y));

        Integer desconto = null;
        int descSeguro = (desconto != null) ? desconto : 0;
        BigDecimal total = new BigDecimal("0.10").add(new BigDecimal("0.20"));
        System.out.println("descSeguro: " + descSeguro + " | total BigDecimal: " + total);
    }
}`,
  },
  {
    id: "js-primitivos-coercao-pegadinhas",
    track: "js",
    playgroundLang: "javascript",
    category: "Fundamentos & Pegadinhas",
    title: "Os 7 Primitivos, Coerção, Truthy/Falsy, ?? e Imutabilidade",
    summary: "Guia rápido anti-armadilhas em JavaScript moderno e Node.js.",
    code: `// 7 Primitivos: number, bigint (10n), string, boolean, undefined, null, symbol
const soma = Number("10") + 5;      // 15 ("10" + 5 vira "105"!)
const flag = Boolean(0);            // false (NUNCA new Boolean(false)!)
const ehNan = Number.isNaN(NaN);    // true  (NaN === NaN é false!)

// Nullish Coalescing (??) preserva 0 e "" (diferente do ||):
const frete = 0;
const cobrado = frete ?? 19.9;      // 0

// Ordenação numérica imutável (sort puro ordena como texto!):
const ordenados = [10, 2, 30].toSorted((a, b) => a - b); // [2, 10, 30]`,
  },
];
