import type { TrackSlug } from "./track-meta";
import { getModuleSlideDeck, type ModuleMicroCheck } from "./module-slides";

export type VisualDemoId =
  | "intro-layers"
  | "intro-memory"
  | "intro-http"
  | "intro-algorithm"
  | "java-variables"
  | "java-conditionals"
  | "java-loops"
  | "html-structure"
  | "css-boxmodel";

export interface LessonFlowStep {
  title: string;
  caption: string;
  code?: string;
  highlightLines?: number[];
  badge?: string;
}

export interface LessonCard {
  id: string;
  /** Etiqueta curta do card (ex.: "Card 01") */
  badge: string;
  /** Divisor de etapa opcional exibido acima do card (estilo "01 · ETAPA INICIAL") */
  stageNumber?: string;
  stageLabel?: string;
  title: string;
  paragraphs: string[];
  /** Palco visual animado interativo específico do conceito */
  visualDemo?: VisualDemoId;
  visualCaption?: string;
  /** Carrossel "Flow" passo a passo dentro do card */
  flowSteps?: LessonFlowStep[];
  /** Bloco de código com numeração e botão de copiar */
  codeBlock?: {
    title: string;
    language: string;
    code: string;
    highlightLines?: number[];
  };
  /** Comparação visual Evite vs Prefira */
  compare?: {
    avoidLabel?: string;
    avoid: string;
    preferLabel?: string;
    prefer: string;
  };
  /** Caixa de destaque / Regra de Ouro */
  takeaway?: string;
}

export interface ModuleLesson {
  trackSlug: TrackSlug;
  topicId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  isPilotCurated: boolean;
  heroTag: string;
  cards: LessonCard[];
  microCheck: ModuleMicroCheck;
}

type CuratedLessonDef = Omit<
  ModuleLesson,
  "trackSlug" | "topicId" | "order" | "title" | "subtitle" | "isPilotCurated"
>;

const CURATED_LESSONS: Record<string, CuratedLessonDef> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // TRILHA: INTRODUÇÃO À TECNOLOGIA (ETAPA 0 — TODOS OS 4 MÓDULOS)
  // ═══════════════════════════════════════════════════════════════════════════
  "introducao:conhecendo-programacao": {
    estimatedMinutes: 5,
    heroTag: "Etapa 0 · Sem código",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "O que realmente é um sistema?",
        paragraphs: [
          "Quando você pede uma comida no celular ou faz um Pix no app do banco, parece que tudo acontece dentro da tela. Mas por trás da tela existem **três partes trabalhando juntas**.",
          "Pense em um **restaurante**: o cliente vê o cardápio (Frontend), a cozinha prepara e valida o pedido (Backend) e a despensa guarda os ingredientes e registros (Banco de Dados).",
        ],
        visualDemo: "intro-layers",
        visualCaption: "Animação interativa 1 — Clique em 'Simular Pedido' para ver as 3 camadas conversando.",
        takeaway:
          "Todo sistema web ou aplicativo separa interface visual (Frontend), regras de negócio (Backend) e armazenamento durável (Banco de Dados).",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "COMO SE COMUNICAM",
        title: "Passo a passo de um clique até a resposta",
        paragraphs: [
          "Nenhum botão na tela conversa direto com o banco de dados por segurança. Existe sempre uma sequência ordenada do clique até o resultado voltar para você.",
          "Avance os passos abaixo para acompanhar o trajeto completo de um pedido:",
        ],
        flowSteps: [
          {
            badge: "Passo 1 · Frontend",
            title: "Você clica em 'Finalizar Pedido'",
            caption:
              "O aplicativo ou navegador coleta os itens do carrinho e envia um pedido estruturado pela internet.",
            code: `// O navegador envia uma requisição
POST /api/pedidos
{ "item": "Pizza", "cupom": "BEMVINDO10" }`,
            highlightLines: [2, 3],
          },
          {
            badge: "Passo 2 · Backend",
            title: "O servidor valida tudo antes de aceitar",
            caption:
              "O Backend confere se você está logado, se o cupom é válido e calcula o preço real (nunca confia no valor vindo da tela!).",
            code: `// No servidor (Backend)
if (!cupomValido("BEMVINDO10")) return erro(400);
total = calcularTotalComDesconto(itens);`,
            highlightLines: [2, 3],
          },
          {
            badge: "Passo 3 · Banco de Dados",
            title: "O pedido é gravado com segurança",
            caption:
              "O Banco de Dados salva o registro em disco. Mesmo se o servidor reiniciar, seu pedido continua lá.",
            code: `INSERT INTO pedidos (cliente_id, total, status)
VALUES (42, 54.00, 'CONFIRMADO');`,
            highlightLines: [1, 2],
          },
          {
            badge: "Passo 4 · Retorno",
            title: "A tela atualiza para você",
            caption:
              "O servidor responde `201 Created` e o Frontend desenha a tela verde de 'Pedido confirmado!'.",
            code: `HTTP 201 Created
{ "pedidoId": 1089, "status": "CONFIRMADO" }`,
            highlightLines: [1, 2],
          },
        ],
      },
      {
        id: "card-3",
        badge: "Card 03",
        stageNumber: "03",
        stageLabel: "RESUMO PRÁTICO",
        title: "Por que isso importa desde o dia 1?",
        paragraphs: [
          "Muita gente trava ao começar a programar porque tenta decorar comandos sem saber **onde** aquele código vai rodar.",
          "Agora, sempre que você vir HTML/CSS/React, já sabe que está na **tela (Frontend)**. Quando vir Java/Node/Spring, está na **cozinha (Backend)**. Quando vir SQL, está no **estoque (Banco)**.",
        ],
        takeaway:
          "Antes de escrever qualquer código, pergunte: 'Essa regra pertence à tela, ao servidor ou ao banco de dados?'",
      },
    ],
    microCheck: {
      question:
        "Em um app de delivery, onde deve ficar a regra que verifica se um cupom de desconto é válido e calcula o preço final?",
      options: [
        "No Backend (servidor), para impedir que alguém manipule o preço no navegador",
        "Apenas no CSS da página",
        "Somente no histórico do navegador",
      ],
      correctIndex: 0,
      explanation:
        "Regras críticas de negócio e segurança ficam sempre no Backend — o Frontend é apenas a vitrine visível ao usuário.",
    },
  },

  "introducao:como-computador-funciona": {
    estimatedMinutes: 5,
    heroTag: "Etapa 0 · Hardware & Memória",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "CPU, Memória RAM e SSD: quem faz o quê?",
        paragraphs: [
          "Para programar sem mistério, imagine uma mesa de trabalho: a **CPU (processador)** é você executando tarefas, a **Memória RAM** é a mesa onde ficam os papéis abertos agora, e o **SSD/HD** é o armário onde você guarda arquivos para amanhã.",
          "Teste a simulação abaixo: abra programas na RAM, salve no SSD e veja o que acontece quando a energia cai!",
        ],
        visualDemo: "intro-memory",
        visualCaption: "Animação interativa 1 — Compare o comportamento da RAM (volátil) vs SSD (persistente).",
        takeaway:
          "Variáveis de um programa vivem na Memória RAM (rápida e temporária). Arquivos e bancos de dados vivem no SSD (persistente).",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "POR BAIXO DOS PANOS",
        title: "Do texto que você escreve até o computador executar",
        paragraphs: [
          "Computadores só entendem zeros e uns (**bits**). 8 bits formam **1 Byte** — o suficiente para representar uma letra simples como `A`.",
          "Nós escrevemos em linguagens legíveis (como Java ou JavaScript), e uma ferramenta traduz esse texto para instruções que a CPU entende:",
        ],
        flowSteps: [
          {
            badge: "1 · Código-Fonte",
            title: "Você escreve instruções legíveis",
            caption: "Um arquivo de texto comum (`.java`, `.js`, `.html`) com a lógica que você criou.",
            code: `int pontos = 10 + 5;
System.out.println(pontos);`,
            highlightLines: [1, 2],
          },
          {
            badge: "2 · Compilação / Interpretação",
            title: "Tradução para a máquina",
            caption: "Compiladores (como `javac`) traduzem antes de rodar; interpretadores leem e executam em tempo real.",
            code: `javac Main.java   # verifica erros e gera bytecode
java Main         # executa na JVM usando a RAM`,
            highlightLines: [1, 2],
          },
          {
            badge: "3 · Execução na RAM",
            title: "A CPU executa instrução por instrução",
            caption: "A variável `pontos` é criada na RAM com o valor `15` e exibida na tela.",
            code: `[RAM] pontos = 15
[TELA] 15`,
            highlightLines: [1, 2],
          },
        ],
      },
    ],
    microCheck: {
      question: "O que acontece com os dados guardados apenas na Memória RAM quando o computador é desligado?",
      options: [
        "São apagados porque a RAM é uma memória volátil (temporária)",
        "Ficam gravados para sempre no processador",
        "São enviados automaticamente para a nuvem",
      ],
      correctIndex: 0,
      explanation:
        "A RAM precisa de energia para manter dados. Para não perder informações ao fechar o programa, gravamos em disco (SSD) ou banco de dados.",
    },
  },

  "introducao:como-internet-funciona": {
    estimatedMinutes: 5,
    heroTag: "Etapa 0 · Redes & HTTP",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "Cliente, Servidor, DNS e HTTP",
        paragraphs: [
          "Quando você digita um endereço no navegador, ele consulta o **DNS** (a agenda telefônica da internet) para descobrir o **IP** do servidor.",
          "Depois disso, navegador e servidor conversam trocando **Requisições (Request)** e **Respostas (Response)** via **HTTP/HTTPS**. Teste os códigos de resposta abaixo:",
        ],
        visualDemo: "intro-http",
        visualCaption: "Animação interativa 1 — Clique em cada cenário (200, 404, 500) para ver a conversa Cliente ↔ Servidor.",
        takeaway:
          "Toda página ou API na internet funciona no ciclo Requisição (cliente pede) → Resposta (servidor devolve status + dados).",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "OS CÓDIGOS DE STATUS",
        title: "Lendo o humor do servidor em 3 dígitos",
        paragraphs: [
          "Toda resposta HTTP começa com um número de 3 dígitos que diz imediatamente o que aconteceu:",
        ],
        flowSteps: [
          {
            badge: "2xx · Sucesso",
            title: "200 OK e 201 Created",
            caption: "Tudo deu certo! O servidor entregou os dados pedidos ou criou um novo registro.",
            code: `HTTP/1.1 200 OK
{ "curso": "Formação Dev", "gratuito": true }`,
            highlightLines: [1],
          },
          {
            badge: "4xx · Erro do Cliente",
            title: "400, 401, 403 e 404",
            caption: "Algo faltou ou não foi encontrado no seu pedido (URL errada, falta de login ou sem permissão).",
            code: `HTTP/1.1 404 Not Found
{ "erro": "Página não encontrada" }`,
            highlightLines: [1],
          },
          {
            badge: "5xx · Erro do Servidor",
            title: "500 Internal Server Error",
            caption: "O pedido estava certo, mas algo quebrou dentro da cozinha (bug no servidor ou banco fora do ar).",
            code: `HTTP/1.1 500 Internal Server Error
{ "erro": "Falha temporária no servidor" }`,
            highlightLines: [1],
          },
        ],
      },
    ],
    microCheck: {
      question: "Qual serviço traduz o nome amigável `formacaodev.com.br` para o endereço IP numérico do servidor?",
      options: ["DNS (Domain Name System)", "Memória RAM", "CSS"],
      correctIndex: 0,
      explanation: "O DNS resolve nomes de domínio em endereços IP para que seu navegador saiba exatamente qual servidor chamar.",
    },
  },

  "introducao:logica-antes-do-codigo": {
    estimatedMinutes: 5,
    heroTag: "Etapa 0 · Pensamento Computacional",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "Algoritmo: receita exata antes de qualquer linguagem",
        paragraphs: [
          "Um **algoritmo** é uma sequência finita e sem ambiguidade de passos para resolver um problema: **Entrada → Processamento → Saída**.",
          "Teste a regra de desconto abaixo mudando o valor da compra — preste atenção especial ao que acontece quando o valor é **exatamente R$ 100**!",
        ],
        visualDemo: "intro-algorithm",
        visualCaption: "Animação interativa 1 — Ajuste o valor da compra e acompanhe o algoritmo decidindo o desconto.",
        takeaway:
          "Antes de abrir o editor de código, escreva a lógica em passos simples e teste os casos de borda (como o valor exato do limite).",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "ARMADILHA CLÁSSICA",
        title: "O perigo de `>` vs `>=` em regras de negócio",
        paragraphs: [
          "Um dos bugs mais comuns da vida real acontece nos limites: se a loja promete *'10% de desconto em compras a partir de R$ 100'*, o valor `100` **precisa** estar incluído.",
        ],
        compare: {
          avoidLabel: "Bug no limite (exclui R$ 100)",
          avoid: `se valor > 100:
    aplicarDesconto(10%)`,
          preferLabel: "Correto (inclui R$ 100)",
          prefer: `se valor >= 100:
    aplicarDesconto(10%)`,
        },
      },
    ],
    microCheck: {
      question: "Em uma loja que dá desconto A PARTIR de R$ 100, qual condição garante que uma compra de R$ 100,00 receba o desconto?",
      options: ["valor >= 100", "valor > 100", "valor < 100"],
      correctIndex: 0,
      explanation: "O operador `>=` (maior ou igual) inclui o limite exato de R$ 100, evitando o bug clássico de borda.",
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRILHA: JAVA 25 (PILOTO — MÓDULOS 1, 2 E 3)
  // ═══════════════════════════════════════════════════════════════════════════
  "java:primeiros-passos": {
    estimatedMinutes: 6,
    heroTag: "Java 25 · Módulo 01",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "O que são Variáveis e Tipos em Java?",
        paragraphs: [
          "Imagine a memória do computador como uma estante cheia de **caixas etiquetadas**. Em Java, cada caixa tem um **tipo fixo**: uma caixa de `int` só aceita números inteiros, e uma caixa de `String` só aceita textos.",
          "Clique nos passos abaixo para ver o Java executando linha por linha e criando cada caixa na memória RAM ao vivo:",
        ],
        visualDemo: "java-variables",
        visualCaption: "Animação interativa 1 — Avance as linhas do programa e observe a memória RAM + Console atualizando.",
        takeaway:
          "Java é fortemente tipado: declarar `tipo nome = valor;` protege seu código contra erros bobos antes mesmo de executar.",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "OS 4 TIPOS QUE VOCÊ MAIS VAI USAR",
        title: "Escolhendo a caixa certa para cada dado",
        paragraphs: [
          "Você não precisa decorar dezenas de tipos no primeiro dia. Dominando estes 4, você já resolve quase todos os exercícios iniciais:",
        ],
        flowSteps: [
          {
            badge: "int · Inteiros",
            title: "Números sem vírgula",
            caption: "Ideal para idades, quantidades em estoque, pontuação e contadores.",
            code: `int idade = 22;
int estoque = 15;`,
            highlightLines: [1, 2],
          },
          {
            badge: "double · Decimais",
            title: "Números com ponto decimal",
            caption: "Em Java usamos PONTO (`.`), nunca vírgula (`,`), para casas decimais.",
            code: `double altura = 1.75;
double preco = 49.90;`,
            highlightLines: [1, 2],
          },
          {
            badge: "String · Textos",
            title: "Sempre entre aspas duplas",
            caption: "Note o `S` maiúsculo em `String` — ela representa textos como nomes e mensagens.",
            code: `String nome = "Ana Silva";
System.out.println("Olá, " + nome);`,
            highlightLines: [1, 2],
          },
          {
            badge: "boolean · Verdadeiro ou Falso",
            title: "Apenas `true` ou `false`",
            caption: "A base para todas as decisões de um sistema (usuário ativo? pedido pago?).",
            code: `boolean ativo = true;
boolean temDesconto = false;`,
            highlightLines: [1, 2],
          },
        ],
      },
      {
        id: "card-3",
        badge: "Card 03",
        stageNumber: "03",
        stageLabel: "EXEMPLO COMPLETO",
        title: "Anatomia do seu primeiro programa Java",
        paragraphs: [
          "Todo programa Java executável começa pelo método `main`. Observe a estrutura mínima — você vai vê-la nos primeiros 8 exercícios:",
        ],
        codeBlock: {
          title: "Exercicio01.java",
          language: "java",
          code: `public class Exercicio01 {
    public static void main(String[] args) {
        String aluno = "Lucas";
        int exercicios = 8;
        double progresso = 100.0;

        System.out.println("Aluno: " + aluno);
        System.out.printf("Concluiu %d exercícios (%.0f%%)%n", exercicios, progresso);
    }
}`,
          highlightLines: [2, 3, 4, 7],
        },
        compare: {
          avoidLabel: "Erro clássico de iniciante",
          avoid: `int preco = 19,90;       // vírgula e tipo errado
String nome = 'Lucas';   // aspas simples`,
          preferLabel: "Correto em Java",
          prefer: `double preco = 19.90;    // ponto decimal + double
String nome = "Lucas";   // aspas duplas`,
        },
      },
    ],
    microCheck: {
      question: "Qual declaração em Java está 100% correta para armazenar o preço de um produto (R$ 29,90)?",
      options: [
        `double preco = 29.90;`,
        `int preco = 29,90;`,
        `String preco = '29.90';`,
      ],
      correctIndex: 0,
      explanation: "Números decimais usam `double` (ou `BigDecimal` em sistemas financeiros) e ponto `.` como separador decimal.",
    },
  },

  "java:decisoes-condicionais": {
    estimatedMinutes: 5,
    heroTag: "Java 25 · Módulo 02",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "Ensinando o programa a tomar decisões (if / else)",
        paragraphs: [
          "Um sistema útil não faz sempre a mesma coisa — ele reage aos dados. Com `if`, `else if` e `else`, o Java testa condições de cima para baixo e executa **apenas o primeiro bloco verdadeiro**.",
          "Arraste a nota abaixo de 0 a 10 e veja em tempo real qual caminho do `if / else if / else` acende:",
        ],
        visualDemo: "java-conditionals",
        visualCaption: "Animação interativa 1 — Altere a nota do aluno para ver o fluxo de decisão em tempo real.",
        takeaway:
          "Em uma cadeia `if / else if / else`, assim que uma condição dá `true`, as demais abaixo dela são ignoradas.",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "CUIDADO COM TEXTOS",
        title: "Comparando números (`==`) vs Strings (`.equals()`)",
        paragraphs: [
          "Para números (`int`, `double`), `==` compara valores normalmente. Mas para `String` (textos), use **sempre `.equals()`**!",
        ],
        compare: {
          avoidLabel: "Armadilha em Java",
          avoid: `if (status == "PAGO") {
    // Pode falhar com textos vindos do usuário!
}`,
          preferLabel: "Seguro em Java",
          prefer: `if ("PAGO".equals(status)) {
    // Compara conteúdo e evita NullPointerException!
}`,
        },
        takeaway: "Números → `==`, `!=`, `>=`, `<=`. Textos (`String`) → sempre `.equals()`.",
      },
    ],
    microCheck: {
      question: "Qual é a forma segura de verificar se uma `String perfil` contém exatamente o texto `\"ADMIN\"` em Java?",
      options: [
        `"ADMIN".equals(perfil)`,
        `perfil == "ADMIN"`,
        `perfil = "ADMIN"`,
      ],
      correctIndex: 0,
      explanation: "`.equals()` compara o conteúdo dos caracteres, e colocar a constante primeiro (`\"ADMIN\".equals(perfil)`) evita erro mesmo se `perfil` for `null`.",
    },
  },

  "java:lacos-repeticao": {
    estimatedMinutes: 5,
    heroTag: "Java 25 · Módulo 03",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "Repetindo tarefas sem copiar e colar código (`for` e `while`)",
        paragraphs: [
          "Precisa somar 100 vendas ou imprimir uma tabuada? Em vez de repetir 100 linhas, usamos um **laço de repetição**. O `for` tem 3 partes claras: **início**, **condição de parada** e **incremento**.",
          "Clique em **Próximo passo** ou **Play** abaixo para ver cada volta do laço `for` atualizando `i` e `soma`:",
        ],
        visualDemo: "java-loops",
        visualCaption: "Animação interativa 1 — Acompanhe cada iteração do laço `for` acumulando a soma passo a passo.",
        takeaway:
          "Use `for` quando souber quantas repetições quer fazer; use `while` quando repetir até uma condição mudar.",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "EXEMPLO PRÁTICO",
        title: "Acumulador clássico em Java",
        paragraphs: [
          "Um padrão que aparece em centenas de problemas reais é criar uma variável acumuladora fora do laço (`int soma = 0;`) e ir somando dentro de cada volta:",
        ],
        codeBlock: {
          title: "SomaAcumulada.java",
          language: "java",
          code: `int soma = 0;
for (int i = 1; i <= 5; i++) {
    soma += i; // soma = soma + i
}
System.out.println("Total: " + soma); // Total: 15`,
          highlightLines: [1, 2, 3],
        },
      },
    ],
    microCheck: {
      question: "Quantas vezes o laço `for (int i = 1; i <= 5; i++)` executa o seu bloco interno?",
      options: ["5 vezes (i = 1, 2, 3, 4, 5)", "4 vezes (i = 1, 2, 3, 4)", "6 vezes"],
      correctIndex: 0,
      explanation: "Começa em 1 e continua enquanto `i <= 5`, executando para os valores 1, 2, 3, 4 e 5 (total: 5 voltas).",
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // TRILHA: HTML5 & CSS3 (PILOTO — MÓDULOS 1 E 2)
  // ═══════════════════════════════════════════════════════════════════════════
  "html-css:primeiros-passos": {
    estimatedMinutes: 5,
    heroTag: "HTML5 · Módulo 01",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "Como o navegador lê Tags HTML",
        paragraphs: [
          "HTML não é uma linguagem de programação — é uma **linguagem de marcação**. Você envolve cada pedaço de conteúdo com **tags** (`<h1>`, `<p>`, `<a>`) para dizer ao navegador o que cada elemento significa.",
          "Clique nos passos abaixo para ver o código HTML à esquerda construindo a página real no navegador à direita:",
        ],
        visualDemo: "html-structure",
        visualCaption: "Animação interativa 1 — Veja cada tag HTML ganhando vida dentro do navegador.",
        takeaway:
          "Tags semânticas (`<header>`, `<main>`, `<h1>`, `<p>`, `<article>`) dão significado para navegadores, Google (SEO) e leitores de tela.",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "ANATOMIA DE UMA TAG",
        title: "Abertura, atributo, conteúdo e fechamento",
        paragraphs: [
          "A maioria das tags funciona em pares: uma tag de abertura `<a ...>` e uma de fechamento `</a>`. Atributos como `href` ficam sempre dentro da tag de abertura:",
        ],
        flowSteps: [
          {
            badge: "1 · Títulos (h1–h6)",
            title: "Hierarquia de títulos",
            caption: "Use apenas um `<h1>` por página para o título principal, seguido de `<h2>` para seções.",
            code: `<h1>Minha Primeira Página</h1>
<h2>Sobre mim</h2>`,
            highlightLines: [1, 2],
          },
          {
            badge: "2 · Parágrafos e Listas",
            title: "Organizando texto e itens",
            caption: "`<p>` cria parágrafos respirados; `<ul>` + `<li>` cria listas com marcadores.",
            code: `<p>Estou aprendendo HTML5 na prática.</p>
<ul>
  <li>Tags semânticas</li>
  <li>Links e imagens</li>
</ul>`,
            highlightLines: [1, 2, 3],
          },
          {
            badge: "3 · Links e Imagens",
            title: "Atributos essenciais (`href`, `src`, `alt`)",
            caption: "Sempre coloque `alt` descritivo em `<img>` para acessibilidade.",
            code: `<a href="https://formacaodev.com.br">Acessar plataforma</a>
<img src="capa.png" alt="Ilustração de código no monitor" />`,
            highlightLines: [1, 2],
          },
        ],
      },
      {
        id: "card-3",
        badge: "Card 03",
        stageNumber: "03",
        stageLabel: "MODELO PRONTO",
        title: "Esqueleto padrão de todo documento HTML5",
        paragraphs: [
          "Todo arquivo `index.html` moderno segue esta estrutura base. Você pode copiar como referência sempre que precisar:",
        ],
        codeBlock: {
          title: "index.html",
          language: "html",
          code: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Meu Primeiro Site</title>
</head>
<body>
  <main>
    <h1>Olá, Web!</h1>
    <p>Este conteúdo aparece dentro da tela do navegador.</p>
  </main>
</body>
</html>`,
          highlightLines: [1, 8, 9, 10],
        },
      },
    ],
    microCheck: {
      question: "Onde deve ficar todo o conteúdo visível da página (títulos, parágrafos, botões e imagens) em um arquivo HTML?",
      options: ["Dentro da tag `<body>`", "Dentro da tag `<head>`", "Fora da tag `<html>`"],
      correctIndex: 0,
      explanation: "O `<head>` guarda metadados (título da aba, charset, links de CSS); tudo o que o usuário vê na tela fica dentro do `<body>`.",
    },
  },

  "html-css:fundamentos-css": {
    estimatedMinutes: 6,
    heroTag: "CSS3 · Módulo 02",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "O segredo do CSS: tudo na tela é uma Caixa (Box Model)",
        paragraphs: [
          "No CSS, todo elemento HTML — seja um botão, um texto ou um card — é uma caixa composta por 4 camadas concêntricas: **Conteúdo → Padding (respiro interno) → Border (borda) → Margin (espaço externo)**.",
          "Clique nas camadas abaixo ou ajuste os controles para sentir visualmente a diferença entre `padding` e `margin`:",
        ],
        visualDemo: "css-boxmodel",
        visualCaption: "Animação interativa 1 — Clique em cada camada do Box Model para ver exatamente o que ela altera.",
        takeaway:
          "`padding` empurra o conteúdo para dentro da borda (aumenta a área clicável); `margin` empurra outros elementos para longe fora da borda.",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "BOAS PRÁTICAS",
        title: "Sempre comece com `box-sizing: border-box`",
        paragraphs: [
          "Sem `border-box`, se você cria um card de `300px` e adiciona `20px` de padding, ele cresce para `340px` e quebra seu layout. Com `border-box`, o padding fica incluído dentro dos `300px`.",
        ],
        codeBlock: {
          title: "style.css",
          language: "css",
          code: `* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.botao {
  padding: 12px 24px;       /* 12px vertical | 24px horizontal */
  border: 2px solid #38bdf8;
  border-radius: 10px;
  margin-top: 16px;
  transition: transform 0.2s ease;
}

.botao:hover {
  transform: translateY(-2px);
}`,
          highlightLines: [2, 8, 9, 15],
        },
      },
    ],
    microCheck: {
      question: "Qual propriedade aumenta o espaço **interno** entre o texto de um botão e a sua própria borda?",
      options: ["padding", "margin", "z-index"],
      correctIndex: 0,
      explanation: "`padding` controla o espaçamento interno (dentro da borda), enquanto `margin` controla o afastamento externo em relação a outros elementos.",
    },
  },
};

/**
 * Retorna a aula estruturada em Cards para qualquer módulo da plataforma.
 * - Módulos curados (piloto: introducao, java 1..3, html-css 1..2) usam narrativa rica + palcos animados dedicados.
 * - Demais módulos são automaticamente adaptados do `ModuleSlideDeck` para o mesmo formato limpo em Cards.
 */
export function getModuleLesson(trackSlug: TrackSlug, topicId: string): ModuleLesson | null {
  const deck = getModuleSlideDeck(trackSlug, topicId);
  if (!deck) return null;

  const curated = CURATED_LESSONS[`${trackSlug}:${topicId}`];
  if (curated) {
    return {
      trackSlug: deck.trackSlug,
      topicId: deck.topicId,
      order: deck.order,
      title: deck.title,
      subtitle: deck.subtitle,
      isPilotCurated: true,
      ...curated,
    };
  }

  // Fallback inteligente que converte qualquer módulo legado para o formato limpo de Cards
  const cards: LessonCard[] = [
    {
      id: "card-1",
      badge: "Card 01",
      stageNumber: "01",
      stageLabel: "CONTEXTO DO MÓDULO",
      title: deck.title,
      paragraphs: [deck.subtitle, deck.realWorldUse],
      flowSteps: [
        {
          badge: "Etapa 01",
          title: "Ponto de partida",
          caption: deck.flowSteps[0],
        },
        {
          badge: "Etapa 02",
          title: "Processamento / Aplicação",
          caption: deck.flowSteps[1],
        },
        {
          badge: "Etapa 03",
          title: "Resultado esperado",
          caption: deck.flowSteps[2],
        },
      ],
    },
    {
      id: "card-2",
      badge: "Card 02",
      stageNumber: "02",
      stageLabel: "CONCEITOS-CHAVE",
      title: "Peças que você vai dominar neste módulo",
      paragraphs: [
        "Avance pelos cartões abaixo para revisar os conceitos principais antes de abrir o editor:",
      ],
      flowSteps: deck.pillars.map((p, idx) => ({
        badge: `${String(idx + 1).padStart(2, "0")} · ${p.category}`,
        title: p.term,
        caption: p.summary,
        code: p.snippet,
      })),
    },
    {
      id: "card-3",
      badge: "Card 03",
      stageNumber: "03",
      stageLabel: "NA PRÁTICA",
      title: deck.codeTitle,
      paragraphs: [
        "Observe o padrão abaixo e compare o que evitar vs. o que preferir no dia a dia:",
      ],
      codeBlock: {
        title: deck.codeTitle,
        language: trackSlug,
        code: deck.codeExample,
      },
      compare: {
        avoid: deck.avoidSnippet,
        prefer: deck.preferSnippet,
      },
      takeaway: `Armadilha comum: ${deck.commonMistake}`,
    },
  ];

  return {
    trackSlug: deck.trackSlug,
    topicId: deck.topicId,
    order: deck.order,
    title: deck.title,
    subtitle: deck.subtitle,
    estimatedMinutes: deck.estimatedMinutes,
    isPilotCurated: false,
    heroTag: `Módulo ${String(deck.order).padStart(2, "0")}`,
    cards,
    microCheck: deck.microCheck,
  };
}
