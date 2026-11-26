import type { TrackSlug } from "./track-meta";
import {
  TRACK_OVERVIEWS,
  TRACK_TOPICS,
  getExercisePracticalContext,
  type TrackTopic,
} from "./track-curriculum";
import { getExerciseGuide } from "./exercise-guides";
import { getConceptsForExercise } from "./exercise-concepts";
import { CHALLENGES_BANK } from "./challenges-bank";

export interface ModulePillar {
  term: string;
  category: string;
  summary: string;
  snippet?: string;
}

export interface ModuleMicroCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleSlideDeck {
  trackSlug: TrackSlug;
  topicId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  exerciseCount: number;
  flowSteps: [string, string, string];
  realWorldUse: string;
  pillars: ModulePillar[];
  codeExample: string;
  codeTitle: string;
  avoidSnippet: string;
  preferSnippet: string;
  commonMistake: string;
  microCheck: ModuleMicroCheck;
}

export const LOCAL_MODULE_SLIDES_KEY = "formacao_completed_slides_v1";

function makeSlideKey(trackSlug: string, topicId: string): string {
  return `${trackSlug}:${topicId}`;
}

export function getCompletedModuleIntros(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(LOCAL_MODULE_SLIDES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as Record<string, string>;
  } catch {
    return {};
  }
}

export function isModuleIntroDone(trackSlug: string, topicId: string): boolean {
  const map = getCompletedModuleIntros();
  return Boolean(map[makeSlideKey(trackSlug, topicId)]);
}

export function markModuleIntroDone(trackSlug: string, topicId: string): boolean {
  if (typeof window === "undefined") return false;
  const key = makeSlideKey(trackSlug, topicId);
  const current = getCompletedModuleIntros();
  if (current[key]) return false;

  const next: Record<string, string> = {
    ...current,
    [key]: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(LOCAL_MODULE_SLIDES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return true;
}

type CuratedDeckOverride = Omit<
  ModuleSlideDeck,
  "trackSlug" | "topicId" | "order" | "title" | "subtitle" | "exerciseCount"
>;

const CURATED_DECKS: Record<string, CuratedDeckOverride> = {
  "introducao:conhecendo-programacao": {
    estimatedMinutes: 2,
    flowSteps: [
      "Cliente interage com o Frontend (cardápio/tela)",
      "Backend processa regras de negócio (cozinha)",
      "Banco de Dados guarda as informações (estoque)",
    ],
    realWorldUse:
      "Em qualquer aplicativo moderno — delivery, banco digital ou rede social — entender a separação entre Frontend, Backend e Banco de Dados permite diagnosticar problemas e conversar com toda a equipe técnica.",
    pillars: [
      {
        term: "Frontend (Cardápio)",
        category: "Camada Visual",
        summary: "Tudo o que o usuário vê, lê e clica na tela (Web, Desktop ou Mobile).",
      },
      {
        term: "Backend (Cozinha)",
        category: "Regras & Segurança",
        summary: "Valida senhas, calcula preços, aplica cupons e coordena o sistema no servidor.",
      },
      {
        term: "Banco de Dados (Estoque)",
        category: "Persistência",
        summary: "Armazena pedidos, usuários e produtos de forma organizada e durável.",
      },
      {
        term: "Linguagem, Biblioteca & Framework",
        category: "Ecossistema",
        summary: "Linguagem é o idioma; biblioteca é ferramenta pontual; framework organiza a arquitetura inteira.",
      },
    ],
    codeTitle: "Fluxo de um pedido (sem código)",
    codeExample: `1. Usuário clica em "Finalizar Pedido" no Frontend\n2. Backend confere estoque, cupom e calcula total\n3. Banco de Dados grava o pedido e atualiza o saldo`,
    avoidSnippet: `Validar preço ou senha apenas na tela do usuário\n(qualquer pessoa pode alterar no navegador!)`,
    preferSnippet: `Frontend coleta os dados com boa UX;\nBackend valida regras e Banco persiste com segurança.`,
    commonMistake:
      "Tentar aprender várias linguagens ao mesmo tempo antes de construir o modelo mental de como um sistema funciona.",
    microCheck: {
      question: "Na analogia do restaurante, qual camada corresponde à cozinha onde as regras de negócio são executadas?",
      options: [
        "Frontend (salão e cardápio)",
        "Backend (processamento e validação)",
        "Apenas o cabo de internet",
      ],
      correctIndex: 1,
      explanation: "O Backend é a cozinha: recebe o pedido, aplica as regras de negócio e consulta o estoque (Banco de Dados).",
    },
  },
  "introducao:como-computador-funciona": {
    estimatedMinutes: 2,
    flowSteps: [
      "Sistema Operacional carrega o programa do SSD para a RAM",
      "CPU busca e executa instruções (bits 0 e 1)",
      "Salvar (Ctrl+S) persiste os dados de volta no SSD",
    ],
    realWorldUse:
      "Saber diferenciar memória volátil (RAM) de armazenamento persistente (SSD/HD) evita perda de dados e ajuda a entender por que servidores usam cache em RAM e bancos gravam em disco.",
    pillars: [
      {
        term: "CPU, Bits e Bytes",
        category: "Hardware",
        summary: "1 bit é 0 ou 1; 8 bits formam 1 byte. A CPU executa bilhões de instruções por segundo.",
      },
      {
        term: "Memória RAM (Volátil)",
        category: "Execução",
        summary: "Ultra rápida para programas abertos, mas apaga tudo se faltar energia.",
      },
      {
        term: "SSD / HD (Persistente)",
        category: "Armazenamento",
        summary: "Mantém arquivos, fotos e bancos de dados intactos mesmo com o PC desligado.",
      },
      {
        term: "Código-Fonte → Processo",
        category: "Execução",
        summary: "O código salvo em arquivo é compilado ou interpretado e roda na RAM como processo.",
      },
    ],
    codeTitle: "Ciclo de vida na memória",
    codeExample: `Abrir app  → copia do SSD para a RAM\nEditar     → muda apenas na RAM (temporário)\nSalvar     → grava no SSD (persistente)`,
    avoidSnippet: `Trabalhar horas sem salvar achando que o texto\naberto na RAM sobrevive a uma queda de energia.`,
    preferSnippet: `Entender que dados em RAM são temporários e\npersistir no disco ou banco tudo que importa.`,
    commonMistake:
      "Confundir espaço de armazenamento (SSD/HD) com Memória RAM de execução.",
    microCheck: {
      question: "Se faltar energia no computador, o que permanece salvo após reiniciar?",
      options: [
        "Apenas o que foi gravado no armazenamento persistente (SSD/HD)",
        "Todas as variáveis temporárias da Memória RAM",
        "Nada sobrevive em nenhum componente",
      ],
      correctIndex: 0,
      explanation: "A RAM é volátil e zera sem energia; o SSD/HD mantém os arquivos salvos.",
    },
  },
  "introducao:como-internet-funciona": {
    estimatedMinutes: 2,
    flowSteps: [
      "Navegador consulta o DNS para descobrir o IP do servidor",
      "Cliente envia requisição HTTP/HTTPS na porta correta",
      "Servidor responde com código de status (200/404/403/500) + JSON",
    ],
    realWorldUse:
      "Todo desenvolvedor web ou backend lê status HTTP e payloads JSON todos os dias para integrar frontends, APIs de pagamento e serviços em nuvem.",
    pillars: [
      {
        term: "DNS, IP e Portas",
        category: "Redes",
        summary: "DNS traduz domínio em IP; a porta (443, 8080) identifica o serviço dentro do servidor.",
      },
      {
        term: "HTTP vs. HTTPS",
        category: "Segurança",
        summary: "HTTPS criptografa os dados em trânsito (TLS), protegendo senhas e pagamentos.",
      },
      {
        term: "Códigos de Status",
        category: "Protocolo",
        summary: "2xx = sucesso (200), 4xx = erro do cliente (403/404), 5xx = falha no servidor (500).",
      },
      {
        term: "Nuvem & Hospedagem",
        category: "Infraestrutura",
        summary: "Mantém sistemas online 24h com capacidade de escalar servidores sob demanda.",
      },
    ],
    codeTitle: "Exemplo de troca HTTP",
    codeExample: `Requisição → GET https://api.loja.dev/produtos/10\nResposta   ← HTTP 200 OK\n{ "id": 10, "nome": "Teclado", "emEstoque": true }`,
    avoidSnippet: `Tratar todo erro de rede como "site fora do ar"\nsem diferenciar 404 (não existe) de 403 (sem permissão).`,
    preferSnippet: `Inspecionar o código HTTP (200, 403, 404, 500)\ne o JSON de erro para saber exatamente o que ocorreu.`,
    commonMistake:
      "Achar que erro 404 ou 403 significa que o servidor caiu (esses são erros de recurso inexistente ou permissão; falha interna do servidor é 5xx).",
    microCheck: {
      question: "Qual código HTTP indica que o recurso existe, mas seu usuário não tem permissão para acessá-lo?",
      options: ["200 OK", "403 Forbidden", "404 Not Found", "500 Internal Server Error"],
      correctIndex: 1,
      explanation: "403 Forbidden significa acesso proibido por falta de permissão.",
    },
  },
  "introducao:logica-antes-do-codigo": {
    estimatedMinutes: 2,
    flowSteps: [
      "Entrada: receber os dados do problema (ex.: valor da compra)",
      "Processamento: aplicar decisões (SE/SENÃO) e repetições",
      "Saída: entregar o resultado e validar casos de borda no teste de mesa",
    ],
    realWorldUse:
      "Programadores experientes desenham o fluxo lógico e testam os limites (como valor exatamente igual a R$ 100) antes de abrir o editor — isso elimina a maioria dos bugs antes mesmo de existir código.",
    pillars: [
      {
        term: "Entrada → Processamento → Saída",
        category: "Fundamento",
        summary: "Todo algoritmo recebe dados, transforma-os por regras claras e gera um resultado.",
      },
      {
        term: "Decisão (SE / SENÃO)",
        category: "Controle",
        summary: "Permite escolher caminhos diferentes conforme uma condição verdadeira ou falsa.",
      },
      {
        term: "Repetição (Loop)",
        category: "Automação",
        summary: "Executa a mesma tarefa sobre listas de itens sem repetir passos manualmente.",
      },
      {
        term: "Teste de Mesa (Limites)",
        category: "Qualidade",
        summary: "Testar abaixo, exatamente igual e acima do limite revela erros sutis como `>` vs `>=`.",
      },
    ],
    codeTitle: "Pseudocódigo do desconto de 10%",
    codeExample: `INÍCIO\n  LER valor_compra\n  SE valor_compra >= 100 ENTÃO\n    total = valor_compra * 0.90\n  SENÃO\n    total = valor_compra\n  EXIBIR total\nFIM`,
    avoidSnippet: `SE valor_compra > 100 ENTÃO aplicar desconto\n// BUG: quem compra exatamente R$ 100 perde o desconto!`,
    preferSnippet: `SE valor_compra >= 100 ENTÃO aplicar desconto\n// Testado com R$ 80 (80), R$ 100 (90) e R$ 150 (135)!`,
    commonMistake:
      "Pular direto para a sintaxe de uma linguagem sem decompor o problema e testar o valor exato do limite.",
    microCheck: {
      question: "Uma loja dá 10% de desconto em compras A PARTIR de R$ 100. Quanto paga quem compra exatamente R$ 100?",
      options: ["R$ 100,00 (sem desconto)", "R$ 90,00 (com 10% de desconto)", "R$ 110,00"],
      correctIndex: 1,
      explanation: "'A partir de R$ 100' usa comparação inclusiva (>= 100), logo R$ 100 recebe 10% de desconto e fica R$ 90,00.",
    },
  },
  "java:primitivos-fundamentos": {
    estimatedMinutes: 3,
    flowSteps: [
      "Escolher o tipo primitivo certo entre os 8 da linguagem (byte..double, char, boolean)",
      "Respeitar literais (L, f), casting e precedência evitando divisão inteira e overflow",
      "Manipular Strings imutáveis e formatar saídas com println e printf",
    ],
    realWorldUse:
      "Todo backend corporativo em Java — de sistemas bancários a APIs de pedidos — começa modelando dados com tipos seguros para evitar truncamentos, estouros de 32 bits ou erros de centavos.",
    pillars: [
      {
        term: "Os 8 Tipos Primitivos",
        category: "Sintaxe",
        summary: "byte, short, int, long (inteiros), float, double (decimais), char ('A') e boolean (true/false).",
        snippet: `long populacao = 8_100_000_000L;\nfloat taxa = 2.5f;\nchar conceito = 'A';`,
      },
      {
        term: "Divisão Inteira & Overflow",
        category: "Pegadinha",
        summary: "int / int corta decimais (5 / 2 == 2) e Integer.MAX_VALUE + 1 estoura para negativo silenciosamente!",
        snippet: `double exato = 5.0 / 2; // 2.5\nlong seguro = Math.addExact(2_000_000_000L, 500_000_000L);`,
      },
      {
        term: "String & Imutabilidade",
        category: "Conceito",
        summary: "String é classe (começa com maiúscula) e toda transformação devolve um novo objeto.",
        snippet: `String limpo = "  Java 25  ".trim().toUpperCase();`,
      },
      {
        term: "Decimal Exato (BigDecimal)",
        category: "Boas Práticas",
        summary: "0.1 + 0.2 em double gera 0.30000000000000004; para dinheiro use sempre BigDecimal com String.",
        snippet: `var total = new BigDecimal("0.10").add(new BigDecimal("0.20"));`,
      },
    ],
    codeTitle: "Tipos Primitivos e Precisão em Java 25",
    codeExample: `int itens = 3;
long pedidoId = 9_500_000_001L;
double pesoKg = 1.75;
char categoria = 'A';
boolean expresso = true;

System.out.printf("Pedido #%d [%c] — %.2f kg (expresso: %b)%n",
    pedidoId, categoria, pesoKg, expresso);`,
    avoidSnippet: `double metade = 5 / 2; // 2.0\nint estouro = 2_147_483_647 + 1; // negativo!`,
    preferSnippet: `double metade = 5.0 / 2; // 2.5\nlong seguro = 2_147_483_647L + 1;`,
    commonMistake:
      "Dividir dois inteiros (5 / 2) esperando 2.5 ou esquecer o sufixo L em literais long grandes.",
    microCheck: {
      question: "Qual será o valor armazenado em `double resultado = 5 / 2;` em Java?",
      options: ["2.5", "2.0", "Erro de compilação"],
      correctIndex: 1,
      explanation:
        "Como 5 e 2 são literais `int`, o Java executa divisão inteira (resultando em 2) e só depois converte para `double` (2.0). Use `5.0 / 2` para obter 2.5.",
    },
  },

  "java:wrappers-pegadinhas": {
    estimatedMinutes: 3,
    flowSteps: [
      "Diferenciar primitivos na Stack (valor bruto) de Wrappers na Heap (objetos que aceitam null)",
      "Entender Autoboxing/Unboxing e prevenir NullPointerException silencioso",
      "Dominar .equals() vs == (Integer Cache -128..127 e String Pool)",
    ],
    realWorldUse:
      "Em APIs Spring Boot e bancos SQL, colunas opcionais viram Wrappers (`Integer`, `Long`, `Boolean`); saber tratar `null` e comparar com `.equals()` evita os bugs mais traiçoeiros de produção.",
    pillars: [
      {
        term: "Classes Wrapper",
        category: "Conceito",
        summary: "Byte, Short, Integer, Long, Float, Double, Character e Boolean envolvem primitivos como objetos.",
        snippet: `Integer idadeOpcional = null;\nint limite = Integer.parseInt("42");`,
      },
      {
        term: "Integer Cache (-128..127)",
        category: "Pegadinha",
        summary: "Com ==, Integer 100 == 100 dá true, mas Integer 128 == 128 dá false! Use sempre .equals().",
        snippet: `Integer a = 128, b = 128;\nboolean igual = a.equals(b); // true`,
      },
      {
        term: "Unboxing de null (NPE)",
        category: "Pegadinha",
        summary: "Atribuir ou somar um Integer nulo em um int chama .intValue() e lança NullPointerException!",
        snippet: `int desc = (descontoWrapper != null) ? descontoWrapper : 0;`,
      },
    ],
    codeTitle: "Comparação e Unboxing Seguros",
    codeExample: `Integer codigoA = 500;
Integer codigoB = 500;
Integer desconto = null;

boolean mesmoCodigo = codigoA.equals(codigoB); // true!
int valorDesconto = (desconto != null) ? desconto : 0;
System.out.println(mesmoCodigo + " | Desconto: " + valorDesconto);`,
    avoidSnippet: `Integer x = 128, y = 128;\nif (x == y) { ... } // false!\nint total = 100 - descontoNulo; // NPE!`,
    preferSnippet: `if (x.equals(y)) { ... } // true!\nint total = 100 - (descontoNulo != null ? descontoNulo : 0);`,
    commonMistake:
      "Confiar no `==` para comparar `Integer` ou `String` porque funcionou em testes com números pequenos (-128 a 127).",
    microCheck: {
      question: "Qual é o resultado de `Integer a = 200; Integer b = 200; System.out.println(a == b);` em Java?",
      options: ["true", "false", "NullPointerException"],
      correctIndex: 1,
      explanation:
        "200 está fora do Integer Cache (-128 a 127), então `a` e `b` são dois objetos distintos na Heap e `==` compara referências, retornando `false`.",
    },
  },

  "js:primitivos-fundamentos": {
    estimatedMinutes: 3,
    flowSteps: [
      "Declarar variáveis seguras com const e let conhecendo os 7 tipos primitivos",
      "Distinguir number, BigInt, string, boolean, undefined, null e Symbol",
      "Converter tipos explicitamente com Number(), String() e Boolean()",
    ],
    realWorldUse:
      "Em aplicações React, Next.js e APIs Node.js, dominar os 7 primitivos e conversões explícitas elimina erros de concatenação e escopo desde o primeiro arquivo.",
    pillars: [
      {
        term: "const vs let",
        category: "Sintaxe",
        summary: "Prefira const por padrão; use let apenas para reatribuições, aposentando o antigo var.",
        snippet: `const taxa = 0.1;\nlet total = 100;\ntotal += total * taxa;`,
      },
      {
        term: "7 Tipos Primitivos",
        category: "Conceito",
        summary: "number, bigint (10n), string, boolean, undefined, null e symbol são imutáveis e copiados por valor.",
        snippet: `const id = 9007199254740993n;\nconst cupom = null;`,
      },
      {
        term: "Conversão Explícita",
        category: "Método",
        summary: "Converta textos com Number() ou parseInt(str, 10) antes de qualquer soma.",
        snippet: `const soma = Number("42") + 8; // 50`,
      },
    ],
    codeTitle: "Primitivos e Conversão Segura em Node.js",
    codeExample: `const produto = "Teclado";
const qtdTexto = "3";
const preco = 199.9;

const total = Number(qtdTexto) * preco;
console.log(\`\${produto}: R$ \${total.toFixed(2)}\`);`,
    avoidSnippet: `var qtd = "3";\nconst total = qtd + 1; // "31" (concatenou!)`,
    preferSnippet: `const qtd = Number("3");\nconst total = qtd + 1; // 4`,
    commonMistake:
      "Somar strings numéricas sem converter com Number() antes, gerando concatenação silenciosa.",
    microCheck: {
      question: "Qual é o resultado de `console.log(\"10\" + 5)` em JavaScript?",
      options: ["15", "\"105\"", "NaN"],
      correctIndex: 1,
      explanation:
        "Quando um dos lados do operador `+` é uma string, o JavaScript faz concatenação em vez de soma numérica, resultando em `\"105\"`.",
    },
  },

  "html-css:primeiros-passos": {
    estimatedMinutes: 2,
    flowSteps: [
      "Estruturar a página com tags semânticas (header, main, footer)",
      "Organizar hierarquia de títulos, listas, links e imagens",
      "Garantir acessibilidade e clareza para navegadores e leitores de tela",
    ],
    realWorldUse:
      "Sites bem ranqueados no Google (SEO) e acessíveis para pessoas com deficiência dependem de HTML semântico limpo antes mesmo de receber a primeira linha de CSS.",
    pillars: [
      {
        term: "Tags Semânticas",
        category: "HTML / CSS",
        summary: "Troque divs genéricas por header, nav, main, section, article e footer para dar significado ao layout.",
        snippet: `<header><h1>Portfólio</h1></header>\n<main><section>...</section></main>`,
      },
      {
        term: "Hierarquia de Títulos",
        category: "HTML / CSS",
        summary: "Use um único <h1> principal por página e siga a ordem lógica h2 → h3 sem pular níveis.",
        snippet: `<h1>Título Principal</h1>\n<h2>Sobre o Projeto</h2>`,
      },
      {
        term: "Links e Imagens Acessíveis",
        category: "HTML / CSS",
        summary: "Toda <img> precisa de atributo alt descritivo; links externos com target=\"_blank\" pedem rel=\"noopener noreferrer\".",
        snippet: `<img src="foto.jpg" alt="Perfil de Ana" />\n<a href="https://..." target="_blank" rel="noopener noreferrer">GitHub</a>`,
      },
    ],
    codeTitle: "Documento HTML5 Semântico",
    codeExample: `<header>
  <h1>Ana Silva — Desenvolvedora Web</h1>
  <nav>
    <a href="#sobre">Sobre</a>
    <a href="#projetos">Projetos</a>
  </nav>
</header>
<main>
  <section id="sobre">
    <h2>Sobre mim</h2>
    <p>Construo interfaces rápidas e acessíveis.</p>
  </section>
</main>`,
    avoidSnippet: `<div class="topo"><div class="titulo">Site</div></div>\n<img src="banner.png">`,
    preferSnippet: `<header><h1>Site</h1></header>\n<img src="banner.png" alt="Banner principal do curso" />`,
    commonMistake:
      "Usar <div> para tudo e escolher <h3> ou <h4> apenas pelo tamanho da fonte — o tamanho se ajusta no CSS, nunca quebrando a hierarquia semântica.",
    microCheck: {
      question: "Por que o atributo `alt` em tags `<img>` é obrigatório nas boas práticas de HTML5?",
      options: [
        "Define a altura da imagem em pixels",
        "Fornece descrição textual para leitores de tela e quando a imagem falha ao carregar",
        "Ativa o carregamento em alta resolução",
      ],
      correctIndex: 1,
      explanation:
        "O atributo `alt` descreve a imagem para tecnologias assistivas (acessibilidade), mecanismos de busca (SEO) e aparece como fallback se a imagem não carregar.",
    },
  },

  "web:primeiros-passos-dom": {
    estimatedMinutes: 2,
    flowSteps: [
      "Selecionar elementos da página com document.querySelector",
      "Escutar ações do usuário com addEventListener(\"click\", ...)",
      "Atualizar texto e classes CSS dinamicamente via textContent e classList",
    ],
    realWorldUse:
      "Botões de curtir, alternadores de Dark Mode, menus mobile e contadores em tempo real funcionam conectando eventos do usuário a mutações seguras no DOM.",
    pillars: [
      {
        term: "querySelector",
        category: "DOM / Web",
        summary: "Busca o primeiro elemento que corresponde a qualquer seletor CSS (#id, .classe, tag).",
        snippet: `const btn = document.querySelector("#btn-tema");`,
      },
      {
        term: "addEventListener",
        category: "DOM / Web",
        summary: "Registra uma função que roda sempre que o evento acontece, sem misturar JS no HTML.",
        snippet: `btn.addEventListener("click", () => {\n  contador++;\n});`,
      },
      {
        term: "textContent & classList",
        category: "DOM / Web",
        summary: "Altere textos com segurança usando textContent e ligue/desligue estilos com classList.toggle().",
        snippet: `document.body.classList.toggle("dark");\nvisor.textContent = String(contador);`,
      },
    ],
    codeTitle: "Contador Interativo com DOM",
    codeExample: `let cliques = 0;
const visor = document.querySelector("#contador");
const botao = document.querySelector("#btn-somar");

botao.addEventListener("click", () => {
  cliques += 1;
  visor.textContent = \`Cliques: \${cliques}\`;
});`,
    avoidSnippet: `<button onclick="somar()">+</button>\nvisor.innerHTML = entradaUsuario;`,
    preferSnippet: `botao.addEventListener("click", somar);\nvisor.textContent = entradaUsuario;`,
    commonMistake:
      "Passar `somar()` com parênteses no addEventListener — isso executa a função na hora em vez de esperar o clique.",
    microCheck: {
      question: "Qual método alterna uma classe CSS (adiciona se não existir, remove se já existir)?",
      options: [
        "elemento.classList.switch(\"dark\")",
        "elemento.classList.toggle(\"dark\")",
        "elemento.className.flip(\"dark\")",
      ],
      correctIndex: 1,
      explanation:
        "`classList.toggle(\"dark\")` adiciona a classe quando ausente e remove quando presente, ideal para Dark Mode e menus expansíveis.",
    },
  },

  "linux-terminal:primeiros-passos-cli": {
    estimatedMinutes: 2,
    flowSteps: [
      "Descobrir onde você está e listar arquivos (pwd, ls -la)",
      "Navegar, criar e organizar pastas e arquivos (cd, mkdir, cp, mv)",
      "Inspecionar conteúdos rapidamente direto no terminal (cat, head, tail)",
    ],
    realWorldUse:
      "Servidores em nuvem, containers Docker e pipelines de deploy não têm interface gráfica — dominar a navegação no Bash é o que permite operar produção com velocidade e segurança.",
    pillars: [
      {
        term: "pwd, ls e cd",
        category: "Comando",
        summary: "Mostram o diretório atual, listam arquivos (incluindo ocultos com -a) e permitem mudar de pasta.",
        snippet: `pwd\nls -la\ncd projetos/api`,
      },
      {
        term: "mkdir, touch, cp e mv",
        category: "Comando",
        summary: "Criam diretórios aninhados (-p), arquivos vazios, copiam e movem ou renomeiam itens.",
        snippet: `mkdir -p app/logs\nmv rascunho.txt final.txt`,
      },
      {
        term: "cat, head e tail",
        category: "Comando",
        summary: "Exibem o conteúdo completo ou apenas o início/fim de arquivos de texto e logs.",
        snippet: `head -n 5 app.log\ntail -n 10 app.log`,
      },
    ],
    codeTitle: "Rotina Básica de Organização no Bash",
    codeExample: `pwd
mkdir -p relatorios/2026
cp dados.csv relatorios/2026/backup.csv
ls -lh relatorios/2026
head -n 3 relatorios/2026/backup.csv`,
    avoidSnippet: `rm -rf * # apaga tudo sem confirmação!\ncd pasta com espaco`,
    preferSnippet: `ls -la antes de remover\ncd "pasta com espaco"`,
    commonMistake:
      "Esquecer aspas em nomes com espaços ou usar `rm` achando que existe lixeira — no Linux, `rm` remove definitivamente.",
    microCheck: {
      question: "Qual comando cria diretórios aninhados (ex: `a/b/c`) sem falhar se as pastas pai ainda não existirem?",
      options: ["mkdir -p a/b/c", "touch -p a/b/c", "cd -m a/b/c"],
      correctIndex: 0,
      explanation:
        "A flag `-p` (parents) no `mkdir` cria toda a árvore de diretórios necessária e não gera erro se a pasta já existir.",
    },
  },

  "devops:ambiente-logs": {
    estimatedMinutes: 2,
    flowSteps: [
      "Carregar configurações do ambiente (.env / process.env)",
      "Validar variáveis obrigatórias no boot (Fail-Fast)",
      "Emitir logs estruturados em JSON para observabilidade",
    ],
    realWorldUse:
      "A metodologia 12-Factor App separa código de configuração para que o mesmo build rode em desenvolvimento, homologação e produção sem vazar segredos no Git.",
    pillars: [
      {
        term: "Variáveis de Ambiente",
        category: "DevOps",
        summary: "Guarde URLs de banco, portas e tokens fora do código-fonte usando process.env.",
        snippet: `const port = Number(process.env.PORT ?? 3000);`,
      },
      {
        term: "Validação Fail-Fast",
        category: "DevOps",
        summary: "Falhe imediatamente na inicialização se faltar uma variável crítica, antes de aceitar tráfego.",
        snippet: `if (!process.env.DATABASE_URL) {\n  throw new Error("DATABASE_URL ausente");\n}`,
      },
      {
        term: "Logs Estruturados (JSON)",
        category: "DevOps",
        summary: "Registre timestamp, nível e contexto em JSON para facilitar buscas em Datadog, Grafana ou CloudWatch.",
        snippet: `console.log(JSON.stringify({ level: "info", msg: "server_started", port }));`,
      },
    ],
    codeTitle: "Boot Seguro com Config + Log JSON",
    codeExample: `const required = ["DATABASE_URL", "JWT_SECRET"];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(JSON.stringify({ level: "error", missing }));
  process.exit(1);
}
console.log(JSON.stringify({ level: "info", status: "ready" }));`,
    avoidSnippet: `const apiKey = "sk_live_123456"; // hardcoded no Git!\nconsole.log("erro no banco");`,
    preferSnippet: `const apiKey = process.env.API_KEY;\nconsole.error(JSON.stringify({ level: "error", service: "db", code: "ECONNREFUSED" }));`,
    commonMistake:
      "Fazer commit do arquivo `.env` no repositório ou deixar o servidor subir sem checar variáveis obrigatórias, quebrando só horas depois em produção.",
    microCheck: {
      question: "Qual é o objetivo da prática 'Fail-Fast' ao validar variáveis de ambiente?",
      options: [
        "Ignorar erros de configuração para manter o app online",
        "Interromper o boot imediatamente quando falta configuração crítica, evitando falhas imprevisíveis",
        "Salvar automaticamente senhas padrão no Git",
      ],
      correctIndex: 1,
      explanation:
        "Fail-Fast detecta configurações ausentes no momento do deploy/boot, evitando que o serviço receba requisições e falhe parcialmente em produção.",
    },
  },

  "seguranca:fundamentos-appsec": {
    estimatedMinutes: 2,
    flowSteps: [
      "Detectar segredos e dados pessoais (PII) em código e logs",
      "Mascarar ou redigir campos sensíveis conforme LGPD",
      "Garantir menor exposição possível em respostas e armazenamento",
    ],
    realWorldUse:
      "Equipes de AppSec e Blue Team rodam secret scanners em pipelines de CI e mascaram CPFs, e-mails e tokens nos logs para prevenir incidentes de vazamento e multas da LGPD.",
    pillars: [
      {
        term: "Secret Scanning",
        category: "Segurança",
        summary: "Identifique chaves de API, tokens AWS/GitHub e senhas antes que cheguem ao repositório.",
        snippet: `const hasSecret = /(ghp_|sk_live_|AKIA)[A-Za-z0-9]+/.test(text);`,
      },
      {
        term: "Mascaramento de PII (LGPD)",
        category: "Segurança",
        summary: "Nunca grave CPF, cartão ou senha em texto claro nos logs; exiba apenas os dígitos necessários.",
        snippet: `const maskCpf = (cpf: string) => cpf.replace(/\\d{3}\\.\\d{3}/, "***.***");`,
      },
      {
        term: "Minimização de Dados",
        category: "Segurança",
        summary: "Retorne na API apenas os campos públicos necessários, removendo hashes e metadados internos.",
        snippet: `const { senhaHash, ...usuarioPublico } = usuario;`,
      },
    ],
    codeTitle: "Sanitização de Log Antes de Gravar",
    codeExample: `function sanitizeLog(payload) {
  const clone = { ...payload };
  if (clone.token) clone.token = "[REDACTED]";
  if (clone.cpf) clone.cpf = clone.cpf.replace(/^\\d{3}\\.\\d{3}/, "***.***");
  return clone;
}
console.log(sanitizeLog({ user: "ana", cpf: "123.456.789-00", token: "abc" }));`,
    avoidSnippet: `console.log("Login payload:", req.body); // vaza senha no log!`,
    preferSnippet: `console.log("Login attempt:", { email: req.body.email });`,
    commonMistake:
      "Logar `req.body` ou `req.headers` inteiros para debugar — isso grava senhas, cookies e Bearer tokens em texto plano nos logs.",
    microCheck: {
      question: "O que deve ser feito ao registrar eventos de autenticação em logs de produção?",
      options: [
        "Registrar a senha e o token JWT completos para facilitar auditoria",
        "Mascarar ou omitir senhas, tokens e dados pessoais sensíveis (PII)",
        "Salvar tudo em um arquivo público na pasta /public",
      ],
      correctIndex: 1,
      explanation:
        "Logs são acessados por múltiplos sistemas e pessoas; senhas, tokens e PII devem ser omitidos ou mascarados (`[REDACTED]`) para cumprir segurança e LGPD.",
    },
  },

  "mysql:primeiros-passos": {
    estimatedMinutes: 2,
    flowSteps: [
      "Escolher exatamente as colunas desejadas com SELECT",
      "Filtrar registros relevantes usando WHERE, LIKE, IN ou BETWEEN",
      "Ordenar e limitar a saída com ORDER BY e LIMIT",
    ],
    realWorldUse:
      "Dashboards de vendas, catálogos de e-commerce e telas de busca em APIs executam milhares de consultas SELECT com filtros e ordenação por segundo no MySQL.",
    pillars: [
      {
        term: "SELECT & Aliases (AS)",
        category: "SQL / MySQL",
        summary: "Liste apenas as colunas necessárias (evite SELECT * em produção) e use AS para nomes legíveis.",
        snippet: `SELECT nome, preco AS valor_unitario\nFROM produtos;`,
      },
      {
        term: "WHERE com Operadores",
        category: "SQL / MySQL",
        summary: "Combine condições com AND/OR, faixas com BETWEEN, listas com IN e padrões de texto com LIKE.",
        snippet: `SELECT nome, preco FROM produtos\nWHERE categoria IN ('Periféricos', 'Monitores')\n  AND preco BETWEEN 100 AND 1500;`,
      },
      {
        term: "ORDER BY & LIMIT",
        category: "SQL / MySQL",
        summary: "Ordene resultados com ASC/DESC e pagine grandes volumes com LIMIT e OFFSET.",
        snippet: `SELECT nome, preco FROM produtos\nORDER BY preco DESC\nLIMIT 5;`,
      },
      {
        term: "NULL com IS NULL",
        category: "SQL / MySQL",
        summary: "NULL representa ausência de valor: nunca compare com = NULL, sempre use IS NULL ou IS NOT NULL.",
        snippet: `SELECT nome FROM clientes\nWHERE telefone IS NOT NULL;`,
      },
    ],
    codeTitle: "Consulta de Catálogo Filtrado no MySQL",
    codeExample: `SELECT nome, categoria, preco
FROM produtos
WHERE ativo = 1
  AND preco >= 150.00
  AND nome LIKE '%Pro%'
ORDER BY preco DESC
LIMIT 10;`,
    avoidSnippet: `SELECT * FROM clientes WHERE email = NULL; -- nunca retorna linhas!`,
    preferSnippet: `SELECT id, nome, email FROM clientes WHERE email IS NULL;`,
    commonMistake:
      "Usar `= NULL` em vez de `IS NULL` no WHERE, ou esquecer a ordem das cláusulas (SELECT → FROM → WHERE → ORDER BY → LIMIT).",
    microCheck: {
      question: "Qual cláusula verifica corretamente se a coluna `desconto` não possui valor preenchido no MySQL?",
      options: [
        "WHERE desconto = NULL",
        "WHERE desconto IS NULL",
        "WHERE desconto == ''",
      ],
      correctIndex: 1,
      explanation:
        "Em SQL, qualquer comparação com `= NULL` resulta em UNKNOWN (falso no WHERE). Para testar valores nulos, use sempre `IS NULL` ou `IS NOT NULL`.",
    },
  },

  "postgresql:primeiros-passos": {
    estimatedMinutes: 2,
    flowSteps: [
      "Projetar colunas e converter tipos de forma limpa com casting ::",
      "Filtrar textos sem diferenciar maiúsculas usando ILIKE e tratar nulos com COALESCE",
      "Ordenar resultados com NULLS LAST e paginar com LIMIT/OFFSET",
    ],
    realWorldUse:
      "Aplicações SaaS, fintechs e plataformas modernas (como Supabase e AWS RDS) dependem do PostgreSQL para consultas expressivas, tipagem rigorosa e buscas rápidas.",
    pillars: [
      {
        term: "ILIKE (Busca Case-Insensitive)",
        category: "PostgreSQL",
        summary: "Enquanto LIKE diferencia maiúsculas de minúsculas no PostgreSQL, ILIKE ignora caixa automaticamente.",
        snippet: `SELECT nome, email FROM usuarios\nWHERE nome ILIKE '%silva%';`,
      },
      {
        term: "Casting com ::",
        category: "PostgreSQL",
        summary: "Atalho idiomático do PostgreSQL para converter tipos (ex.: texto para integer, numeric ou date).",
        snippet: `SELECT '2026-05-01'::date AS inicio,\n       (preco * 0.9)::numeric(10,2) AS com_desconto\nFROM planos;`,
      },
      {
        term: "COALESCE & NULLS LAST",
        category: "PostgreSQL",
        summary: "Substitua valores nulos por um padrão com COALESCE e controle onde nulos aparecem no ORDER BY.",
        snippet: `SELECT nome, COALESCE(apelido, nome) AS exibicao\nFROM usuarios\nORDER BY ultimo_login DESC NULLS LAST;`,
      },
    ],
    codeTitle: "Busca Paginada e Idiomática no PostgreSQL",
    codeExample: `SELECT
  id,
  nome,
  COALESCE(cidade, 'Não informada') AS cidade,
  criado_em::date AS data_cadastro
FROM clientes
WHERE nome ILIKE '%ana%'
  AND ativo = TRUE
ORDER BY criado_em DESC NULLS LAST
LIMIT 20 OFFSET 0;`,
    avoidSnippet: `SELECT nome FROM usuarios WHERE nome LIKE '%ana%'; -- perde 'Ana' no PostgreSQL!`,
    preferSnippet: `SELECT nome FROM usuarios WHERE nome ILIKE '%ana%'; -- encontra 'Ana' e 'ANA'`,
    commonMistake:
      "Usar aspas duplas para strings literais (`WHERE status = \"ativo\"`) — no PostgreSQL aspas duplas identificam colunas/tabelas; textos exigem aspas simples (`'ativo'`).",
    microCheck: {
      question: "Qual operador do PostgreSQL faz busca por padrão de texto ignorando maiúsculas e minúsculas?",
      options: ["LIKE", "ILIKE", "MATCH"],
      correctIndex: 1,
      explanation:
        "No PostgreSQL, `LIKE` é sensível a maiúsculas/minúsculas (case-sensitive), enquanto `ILIKE` realiza comparação case-insensitive.",
    },
  },

  "oracle:primeiros-passos": {
    estimatedMinutes: 2,
    flowSteps: [
      "Testar expressões, datas e funções usando a tabela virtual DUAL",
      "Filtrar e tratar nulos com NVL / COALESCE e aliases claros",
      "Ordenar e limitar linhas com ORDER BY e FETCH FIRST N ROWS ONLY",
    ],
    realWorldUse:
      "Sistemas bancários, ERPs e grandes corporações rodam sobre Oracle Database — conhecer DUAL, SYSDATE, NVL e FETCH FIRST é o passaporte para operar ambientes enterprise.",
    pillars: [
      {
        term: "Tabela DUAL",
        category: "Oracle SQL",
        summary: "No Oracle, todo SELECT exige uma cláusula FROM; use FROM DUAL para avaliar cálculos e funções.",
        snippet: `SELECT SYSDATE AS hoje, 10 * 5 AS total\nFROM DUAL;`,
      },
      {
        term: "NVL e COALESCE",
        category: "Oracle SQL",
        summary: "Substitua valores NULL em cálculos e relatórios para evitar que somas ou concatenações quebrem.",
        snippet: `SELECT nome, salario + NVL(comissao, 0) AS remuneracao\nFROM funcionarios;`,
      },
      {
        term: "FETCH FIRST N ROWS ONLY",
        category: "Oracle SQL",
        summary: "Oracle não usa LIMIT — desde o Oracle 12c, use FETCH FIRST N ROWS ONLY após o ORDER BY.",
        snippet: `SELECT nome, salario\nFROM funcionarios\nORDER BY salario DESC\nFETCH FIRST 5 ROWS ONLY;`,
      },
    ],
    codeTitle: "Top Salários e Remuneração no Oracle",
    codeExample: `SELECT
  nome,
  departamento,
  salario + NVL(bonus, 0) AS total_mensal
FROM funcionarios
WHERE ativo = 'S'
ORDER BY total_mensal DESC
FETCH FIRST 5 ROWS ONLY;`,
    avoidSnippet: `SELECT nome FROM funcionarios ORDER BY salario DESC LIMIT 5; -- erro de sintaxe no Oracle!`,
    preferSnippet: `SELECT nome FROM funcionarios ORDER BY salario DESC FETCH FIRST 5 ROWS ONLY;`,
    commonMistake:
      "Tentar usar `LIMIT 5` ou `SELECT 1 + 1;` sem `FROM DUAL` no Oracle — ambos causam erro de sintaxe (`ORA-00923` / `ORA-00933`).",
    microCheck: {
      question: "Como limitar uma consulta aos 5 primeiros registros após um `ORDER BY` no Oracle Database moderno (12c+)?",
      options: [
        "LIMIT 5",
        "TOP 5",
        "FETCH FIRST 5 ROWS ONLY",
      ],
      correctIndex: 2,
      explanation:
        "O Oracle Database segue o padrão ANSI `FETCH FIRST N ROWS ONLY` (e também suporta `OFFSET M ROWS FETCH NEXT N ROWS ONLY` para paginação).",
    },
  },
};

function inferFlowSteps(trackSlug: TrackSlug, topic: TrackTopic): [string, string, string] {
  const id = topic.id.toLowerCase();

  if (id.includes("condicion") || id.includes("decis")) {
    return [
      "Receber os dados e avaliar condições booleanas (==, >=, &&, ||)",
      "Desviar o fluxo pelo caminho certo com if / else if / switch",
      "Retornar a decisão ou classificação esperada pela regra de negócio",
    ];
  }
  if (id.includes("laco") || id.includes("repet")) {
    return [
      "Definir ponto inicial, condição de parada e incremento",
      "Repetir o bloco atualizando contadores ou acumuladores",
      "Consolidar o resultado final após o fim das iterações",
    ];
  }
  if (id.includes("estruturas-dados") || id.includes("colecoes")) {
    return [
      "Armazenar múltiplos itens em uma coleção ordenada",
      "Percorrer, filtrar, buscar ou transformar cada elemento",
      "Exibir o resumo ou a nova lista processada",
    ];
  }
  if (id.includes("metodos") || id.includes("funcoes")) {
    return [
      "Receber entradas tipadas via parâmetros da função",
      "Executar uma responsabilidade única e bem isolada",
      "Devolver o resultado com return para reutilizar no programa",
    ];
  }
  if (id.includes("wrapper") || id.includes("coercao") || id.includes("pegadinha")) {
    return [
      "Distinguir valor primitivo bruto na Stack de referência/objeto na Heap",
      "Identificar conversões implícitas (autoboxing, unboxing ou coerção de tipos)",
      "Blindar comparações e nulos com .equals(), ===, Number() e BigDecimal",
    ];
  }
  if (id.includes("poo") || id.includes("classes") || id.includes("orientacao-objetos")) {
    return [
      "Abstrair a entidade com atributos privados, construtor e invariantes protegidas",
      "Organizar comportamentos coesos em métodos e compor ou herdar onde fizer sentido",
      "Usar polimorfismo e interfaces para desacoplar regras de negócio",
    ];
  }
  if (id.includes("ioc") || id.includes("dtos")) {
    return [
      "Definir contratos claros (interfaces e Records DTO imutáveis)",
      "Injetar dependências pelo construtor mantendo Services stateless",
      "Validar entradas e traduzir erros de domínio em respostas HTTP padronizadas",
    ];
  }
  if (id.includes("declarativa") || id.includes("imutabilidade")) {
    return [
      "Modelar a interface como função pura do estado: UI = f(state)",
      "Atualizar arrays e objetos de forma imutável disparando re-render previsível",
      "Manter keys estáveis e evitar armadilhas de renderização condicional",
    ];
  }
  if (id.includes("css") || id.includes("layout") || id.includes("interface")) {
    return [
      "Estruturar a marcação HTML limpa e semanticamente correta",
      "Aplicar seletores, Box Model, Flexbox/Grid e variáveis CSS",
      "Validar contraste, espaçamento e responsividade em telas menores",
    ];
  }
  if (id.includes("form")) {
    return [
      "Capturar o evento submit/input e impedir recarga com preventDefault()",
      "Validar os campos obrigatórios e regras de formato",
      "Exibir feedback visual claro de erro ou sucesso ao usuário",
    ];
  }
  if (id.includes("api") || id.includes("assincrono")) {
    return [
      "Disparar a requisição assíncrona com fetch() e async/await",
      "Checar response.ok, exibir estado de loading e tratar erros",
      "Renderizar os dados JSON recebidos na interface",
    ];
  }
  if (id.includes("estado") || id.includes("persistencia")) {
    return [
      "Ler o estado salvo no localStorage com JSON.parse()",
      "Atualizar os dados em memória após cada ação do usuário",
      "Persistir novamente com JSON.stringify() e re-renderizar",
    ];
  }
  if (id.includes("pipes") || id.includes("filtro")) {
    return [
      "Ler arquivos ou fluxos de texto pela entrada padrão",
      "Encadear filtros com | (grep, sed, awk, sort, uniq)",
      "Redirecionar ou exibir apenas as linhas relevantes",
    ];
  }
  if (id.includes("permissoes") || id.includes("script")) {
    return [
      "Configurar permissões de execução (chmod) e shebang #!/usr/bin/env bash",
      "Usar variáveis, condicionais e laços no script",
      "Automatizar rotinas repetitivas com saída previsível",
    ];
  }
  if (id.includes("container")) {
    return [
      "Definir imagem base enxuta e instruções no Dockerfile",
      "Orquestrar serviços, portas e redes no Docker Compose",
      "Verificar saúde da aplicação com healthcheck",
    ];
  }
  if (id.includes("cicd")) {
    return [
      "Disparar o pipeline automaticamente a cada push ou PR",
      "Executar gates de qualidade: lint, testes e build",
      "Publicar com estratégia segura (Canary, Blue-Green ou Rollback)",
    ];
  }
  if (id.includes("owasp")) {
    return [
      "Tratar toda entrada externa como potencialmente maliciosa",
      "Aplicar validação por allowlist, sanitização e consultas parametrizadas",
      "Bloquear payloads de XSS, SQLi e Path Traversal antes da execução",
    ];
  }
  if (id.includes("cripto") || id.includes("hardening")) {
    return [
      "Proteger credenciais com hashing seguro e assinatura HMAC/JWT",
      "Validar expiração, permissões (RBAC) e limites de taxa (rate limit)",
      "Auditar eventos e endurecer headers HTTP em produção",
    ];
  }

  return [
    `Identificar o problema proposto em ${topic.title}`,
    "Aplicar os conceitos-chave com código limpo e incremental",
    `Validar a saída esperada nos exercícios da trilha (${trackSlug})`,
  ];
}

function inferAvoidPrefer(
  trackSlug: TrackSlug,
  topic: TrackTopic
): { avoidSnippet: string; preferSnippet: string } {
  const id = topic.id.toLowerCase();

  if (trackSlug === "java") {
    if (id.includes("wrapper")) {
      return {
        avoidSnippet: `Integer a = 128, b = 128;\nif (a == b) { ... } // false fora do cache!`,
        preferSnippet: `Integer a = 128, b = 128;\nif (a.equals(b)) { ... } // compara valor!`,
      };
    }
    if (id.includes("poo") || id.includes("classes")) {
      return {
        avoidSnippet: `conta.saldo = -500; // atributo público sem validação`,
        preferSnippet: `conta.sacar(new BigDecimal("500.00")); // encapsulado!`,
      };
    }
    if (id.includes("condicion")) {
      return {
        avoidSnippet: `if (nome == "Ana") { ... } // compara referência!`,
        preferSnippet: `if ("Ana".equals(nome)) { ... } // compara conteúdo`,
      };
    }
    if (id.includes("laco")) {
      return {
        avoidSnippet: `while (i < 10) {\n  System.out.println(i); // esqueceu i++ (loop infinito)\n}`,
        preferSnippet: `for (int i = 0; i < 10; i++) {\n  System.out.println(i);\n}`,
      };
    }
    if (id.includes("estruturas") || id.includes("orientacao")) {
      return {
        avoidSnippet: `for (int i = 0; i <= lista.size(); i++) // IndexOutOfBounds!`,
        preferSnippet: `for (int i = 0; i < lista.size(); i++) // limite seguro`,
      };
    }
    return {
      avoidSnippet: `public static void f(int a) { System.out.println(a * 2); }`,
      preferSnippet: `public static int dobrar(int valor) { return valor * 2; }`,
    };
  }

  if (trackSlug === "js") {
    if (id.includes("coercao")) {
      return {
        avoidSnippet: `if (new Boolean(false)) { ... } // objeto é truthy!\nconst soma = "10" + 5; // "105"`,
        preferSnippet: `if (Boolean(false)) { ... }\nconst soma = Number("10") + 5; // 15`,
      };
    }
    if (id.includes("poo") || id.includes("classes")) {
      return {
        avoidSnippet: `conta._saldo = -999; // convenção fraca, continua público`,
        preferSnippet: `class Conta { #saldo = 0; depositar(v) { if (v > 0) this.#saldo += v; } }`,
      };
    }
    if (id.includes("condicion")) {
      return {
        avoidSnippet: `if (status == 0) { ... } // coerção implícita perigosa`,
        preferSnippet: `if (status === 0) { ... } // igualdade estrita`,
      };
    }
    if (id.includes("laco")) {
      return {
        avoidSnippet: `for (let i = 0; i <= itens.length; i++) // último item undefined`,
        preferSnippet: `for (const item of itens) { ... } // limpo e seguro`,
      };
    }
    if (id.includes("estruturas") || id.includes("objetos")) {
      return {
        avoidSnippet: `itens.sort(); // ordena números como texto (10 antes de 2)`,
        preferSnippet: `[...itens].sort((a, b) => a - b); // ordenação numérica`,
      };
    }
    return {
      avoidSnippet: `var x = 10; // escopo confuso e redeclaração silenciosa`,
      preferSnippet: `const valor = 10; // escopo de bloco e imutabilidade`,
    };
  }

  if (trackSlug === "html-css") {
    return {
      avoidSnippet: `<div style="margin-left: 420px; width: 900px">...</div>`,
      preferSnippet: `.container { display: flex; gap: 1rem; max-width: 100%; }`,
    };
  }

  if (trackSlug === "web") {
    if (id.includes("api")) {
      return {
        avoidSnippet: `const res = await fetch(url);\nconst data = await res.json(); // ignora HTTP 404/500`,
        preferSnippet: `const res = await fetch(url);\nif (!res.ok) throw new Error(\`HTTP \${res.status}\`);\nconst data = await res.json();`,
      };
    }
    return {
      avoidSnippet: `lista.innerHTML += \`<li>\${input.value}</li>\`; // risco de XSS`,
      preferSnippet: `const li = document.createElement("li");\nli.textContent = input.value;\nlista.appendChild(li);`,
    };
  }

  if (trackSlug === "linux-terminal") {
    return {
      avoidSnippet: `cat app.log | grep ERROR | grep ERROR`,
      preferSnippet: `grep -n "ERROR" app.log | sort | uniq -c`,
    };
  }

  if (trackSlug === "devops") {
    return {
      avoidSnippet: `FROM node:latest\nRUN npm install\nCOPY . .`,
      preferSnippet: `FROM node:22-alpine\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .`,
    };
  }

  if (trackSlug === "mysql" || trackSlug === "postgresql" || trackSlug === "oracle") {
    if (id.includes("join")) {
      return {
        avoidSnippet: `SELECT * FROM pedidos, clientes; -- produto cartesiano sem ON!`,
        preferSnippet: `SELECT p.id, c.nome\nFROM pedidos p\nINNER JOIN clientes c ON c.id = p.cliente_id;`,
      };
    }
    if (id.includes("agreg") || id.includes("window") || id.includes("analitic")) {
      return {
        avoidSnippet: `SELECT departamento, nome, COUNT(*) FROM equipe GROUP BY departamento;`,
        preferSnippet: `SELECT departamento, COUNT(*) AS total FROM equipe GROUP BY departamento;`,
      };
    }
    return {
      avoidSnippet: `DELETE FROM pedidos; -- apaga a tabela inteira sem WHERE!`,
      preferSnippet: `DELETE FROM pedidos WHERE status = 'CANCELADO' AND criado_em < '2025-01-01';`,
    };
  }

  if (trackSlug === "introducao") {
    return {
      avoidSnippet: `Pular direto para o código sem entender o fluxo\nEntrada → Processamento → Saída.`,
      preferSnippet: `Decompor o problema em passos claros e testar\nos casos de borda antes de codar.`,
    };
  }

  if (trackSlug === "git-github") {
    return {
      avoidSnippet: `git push --force origin main // reescreve histórico da equipe!`,
      preferSnippet: `git checkout -b feat/entrega\ngit push -u origin feat/entrega // abra Pull Request`,
    };
  }

  if (trackSlug === "http-apis") {
    return {
      avoidSnippet: `GET /api/deletarProduto?id=5 // verbo errado e sem segurança`,
      preferSnippet: `DELETE /api/produtos/5\nAuthorization: Bearer <token> // retorna 204 No Content`,
    };
  }

  if (trackSlug === "spring-boot") {
    return {
      avoidSnippet: `double preco = 0.1 + 0.2; // imprecisão binária em dinheiro!`,
      preferSnippet: `BigDecimal total = subtotal.multiply(new BigDecimal("0.90"))\n  .setScale(2, RoundingMode.HALF_UP);`,
    };
  }

  if (trackSlug === "react-nextjs") {
    return {
      avoidSnippet: `// Mutar estado diretamente no React\nitems.push(novo); setItems(items);`,
      preferSnippet: `// Atualização imutável que dispara re-render corretamente\nsetItems((prev) => [...prev, novo]);`,
    };
  }

  return {
    avoidSnippet: `const sql = "SELECT * FROM users WHERE id = " + req.query.id;`,
    preferSnippet: `const sql = "SELECT * FROM users WHERE id = $1";\ndb.query(sql, [req.query.id]);`,
  };
}

function selectMicroCheck(
  trackSlug: TrackSlug,
  topic: TrackTopic,
  pillars: ModulePillar[]
): ModuleMicroCheck {
  const trackChallenges = CHALLENGES_BANK.filter((c) => c.track === trackSlug);

  if (trackChallenges.length > 0) {
    const tokens = `${topic.title} ${topic.subtitle} ${pillars.map((p) => p.term).join(" ")}`
      .toLowerCase()
      .split(/[^a-zà-ú0-9]+/i)
      .filter((w) => w.length >= 4);

    const scored = trackChallenges.map((item, idx) => {
      const hay = `${item.title} ${item.prompt} ${item.explanation}`.toLowerCase();
      let score = 0;
      for (const tk of tokens) {
        if (hay.includes(tk)) score += 1;
      }
      return { item, score, idx };
    });

    scored.sort((a, b) => b.score - a.score || a.idx - b.idx);

    const picked =
      scored[0].score > 0
        ? scored[0].item
        : trackChallenges[(topic.order - 1) % trackChallenges.length];

    return {
      question: picked.prompt,
      options: picked.options,
      correctIndex: picked.correctIndex,
      explanation: picked.explanation,
    };
  }

  return {
    question: `Qual é o principal foco da missão "${topic.title}"?`,
    options: [
      topic.subtitle,
      "Memorizar sintaxe sem testar no editor",
      "Pular validações para economizar linhas de código",
    ],
    correctIndex: 0,
    explanation: `Nesta missão você pratica exatamente: ${topic.subtitle}.`,
  };
}

export function getModuleSlideDeck(
  trackSlug: TrackSlug,
  topicId: string
): ModuleSlideDeck | null {
  const topics = TRACK_TOPICS[trackSlug];
  if (!topics) return null;

  const topic = topics.find((t) => t.id === topicId);
  if (!topic) return null;

  const exerciseCount = Math.max(1, topic.to - topic.from + 1);
  const overrideKey = `${trackSlug}:${topicId}`;
  const curated = CURATED_DECKS[overrideKey];

  if (curated) {
    return {
      trackSlug,
      topicId: topic.id,
      order: topic.order,
      title: topic.title,
      subtitle: topic.subtitle,
      exerciseCount,
      ...curated,
    };
  }

  // Automatic smart generator for all remaining modules across all 7 tracks
  const pillarMap = new Map<string, ModulePillar>();
  let firstGuide: ReturnType<typeof getExerciseGuide> = null;
  let realWorldCandidate: string | null = null;

  for (let num = topic.from; num <= topic.to; num += 1) {
    const guide = getExerciseGuide(trackSlug, num);
    if (!firstGuide && guide) {
      firstGuide = guide;
    }

    if (!realWorldCandidate) {
      const ctx = getExercisePracticalContext(trackSlug, num);
      if (ctx?.realWorld) {
        realWorldCandidate = ctx.realWorld;
      }
    }

    const concepts = getConceptsForExercise(
      trackSlug,
      num,
      topic.title,
      topic.subtitle,
      guide ? `${guide.conceptTitle}\n${guide.howItWorks}` : undefined
    );

    for (const concept of concepts) {
      if (!pillarMap.has(concept.id) && pillarMap.size < 4) {
        pillarMap.set(concept.id, {
          term: concept.term,
          category: concept.category,
          summary: concept.shortMeaning,
          snippet: concept.syntax.split("\n").slice(0, 4).join("\n"),
        });
      }
    }

    if (pillarMap.size >= 4 && firstGuide && realWorldCandidate) {
      break;
    }
  }

  const pillars = Array.from(pillarMap.values());
  if (pillars.length === 0) {
    pillars.push({
      term: topic.title,
      category: "Conceito",
      summary: topic.subtitle,
    });
  }

  const fallbackConcept = getConceptsForExercise(
    trackSlug,
    topic.from,
    topic.title,
    topic.subtitle
  )[0];

  const codeTitle = firstGuide?.conceptTitle ?? fallbackConcept?.term ?? topic.title;
  const codeExample =
    firstGuide?.syntaxExample ??
    fallbackConcept?.syntax ??
    `// Pratique ${topic.title} nos exercícios desta missão`;
  const commonMistake =
    firstGuide?.commonMistake ??
    fallbackConcept?.tip ??
    "Tentar resolver tudo de uma vez sem testar cada etapa separadamente no editor.";

  const overview = TRACK_OVERVIEWS[trackSlug];
  const realWorldUse =
    realWorldCandidate ??
    overview?.realWorldSummary ??
    `${topic.subtitle} — aplicado diariamente em projetos reais de engenharia de software.`;

  const { avoidSnippet, preferSnippet } = inferAvoidPrefer(trackSlug, topic);
  const microCheck = selectMicroCheck(trackSlug, topic, pillars);

  return {
    trackSlug,
    topicId: topic.id,
    order: topic.order,
    title: topic.title,
    subtitle: topic.subtitle,
    estimatedMinutes: Math.min(3, Math.max(2, Math.ceil(exerciseCount / 4))),
    exerciseCount,
    flowSteps: inferFlowSteps(trackSlug, topic),
    realWorldUse,
    pillars,
    codeExample,
    codeTitle,
    avoidSnippet,
    preferSnippet,
    commonMistake,
    microCheck,
  };
}
