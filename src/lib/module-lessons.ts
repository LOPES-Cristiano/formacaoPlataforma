import type { TrackSlug } from "./track-meta";
import { getModuleSlideDeck, type ModuleMicroCheck } from "./module-slides";

export type VisualDemoId =
  | "intro-layers"
  | "intro-memory"
  | "intro-http"
  | "intro-algorithm"
  | "java-variables"
  | "java-wrappers-memory"
  | "java-conditionals"
  | "java-oop-pillars"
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
  // TRILHA: JAVA 25 (FUNDAMENTOS PROFUNDOS, WRAPPERS, CONDICIONAIS, POO E LAÇOS)
  // ═══════════════════════════════════════════════════════════════════════════
  "java:primitivos-fundamentos": {
    estimatedMinutes: 8,
    heroTag: "Java 25 · Módulo 01",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "Os 8 Tipos Primitivos do Java (sem pular etapas!)",
        paragraphs: [
          "Em Java, cada variável é uma caixa com **tamanho em bits e formato fixos** na memória Stack. Antes de criar sistemas grandes, você precisa conhecer de verdade as **4 famílias (8 tipos primitivos)** da linguagem.",
          "Clique nos passos abaixo para acompanhar o Java alocando variáveis na memória RAM e imprimindo no console:",
        ],
        visualDemo: "java-variables",
        visualCaption: "Animação interativa — Avance as linhas do programa e observe a memória RAM + Console atualizando.",
        takeaway:
          "Tipos primitivos começam sempre com letra minúscula (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`). Já `String` começa com maiúscula porque é uma Classe!",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "MAPA COMPLETO DOS 8 PRIMITIVOS",
        title: "Inteiros, Decimais, Caractere Único e Booleano",
        paragraphs: [
          "Navegue pelas 4 famílias para entender quando usar cada tipo e quais sufixos (`L`, `f`) o compilador exige:",
        ],
        flowSteps: [
          {
            badge: "Inteiros · 4 tamanhos",
            title: "byte (8b), short (16b), int (32b) e long (64b)",
            caption: "`int` vai até ~2,1 bilhões. Passou disso (CPF numérico, IDs globais, milissegundos)? Use `long` com `L` no final!",
            code: `byte ddd = 11;               // -128 até 127
short ano = 2026;            // -32.768 até 32.767
int visualizacoes = 950_000; // padrão para inteiros
long populacao = 8_100_000_000L; // exige sufixo L!`,
            highlightLines: [3, 4],
          },
          {
            badge: "Decimais · 2 precisões",
            title: "float (32b, sufixo f) vs double (64b, padrão)",
            caption: "Use ponto decimal (`.`). Para dinheiro exato, veremos que `double` tem imprecisão binária (`0.1 + 0.2`) e pede `BigDecimal`.",
            code: `float taxa = 3.5f;     // exige sufixo f
double preco = 149.90; // dupla precisão (padrão)`,
            highlightLines: [1, 2],
          },
          {
            badge: "Texto unitário · char",
            title: "char usa ASPAS SIMPLES ('A') e guarda 1 caractere Unicode",
            caption: "Não confunda `'A'` (`char` de 16 bits) com `\"A\"` (`String`, objeto de texto com vários métodos).",
            code: `char conceito = 'A';
char simbolo = '\u0041'; // também é 'A' na tabela Unicode!`,
            highlightLines: [1, 2],
          },
          {
            badge: "Lógico · boolean",
            title: "Apenas `true` ou `false` (sem 0 ou 1!)",
            caption: "Diferente de C ou JavaScript, o Java não aceita números como verdadeiro/falso em um `if`.",
            code: `boolean emailConfirmado = true;
boolean contaBloqueada = false;`,
            highlightLines: [1, 2],
          },
        ],
      },
      {
        id: "card-3",
        badge: "Card 03",
        stageNumber: "03",
        stageLabel: "PRIMEIRAS PEGADINHAS",
        title: "Divisão Inteira, Overflow e Concatenação Acidental",
        paragraphs: [
          "Neste primeiro módulo você também já vai vacinar seu código contra três bugs clássicos que derrubam iniciantes e até plenos:",
        ],
        compare: {
          avoidLabel: "3 Pegadinhas Clássicas",
          avoid: `double metade = 5 / 2;              // dá 2.0 (divisão int/int!)
System.out.println("Soma: " + 10 + 5); // imprime "Soma: 105"
int estouro = Integer.MAX_VALUE + 1;   // vira -2147483648!`,
          preferLabel: "Código Consciente em Java",
          prefer: `double metade = 5.0 / 2;               // dá 2.5
System.out.println("Soma: " + (10 + 5)); // imprime "Soma: 15"
long seguro = (long) Integer.MAX_VALUE + 1; // 2147483648L`,
        },
      },
    ],
    microCheck: {
      question: "O que acontece ao executar `double resultado = 5 / 2;` em Java?",
      options: [
        "Armazena `2.0`, pois `5` e `2` são `int` e a divisão inteira descarta o `.5` antes de converter",
        "Armazena `2.5` automaticamente",
        "Não compila porque falta o sufixo `L`",
      ],
      correctIndex: 0,
      explanation: "Em Java, `int / int` produz sempre um `int` (`2`), que só depois vira `2.0`. Use `5.0 / 2` ou `(double) 5 / 2` para obter `2.5`.",
    },
  },

  "java:wrappers-pegadinhas": {
    estimatedMinutes: 8,
    heroTag: "Java 25 · Módulo 02",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "PRIMITIVOS VS WRAPPERS",
        title: "Por que existem `int` e `Integer` ao mesmo tempo?",
        paragraphs: [
          "Cada um dos 8 tipos primitivos tem uma **Classe Wrapper** espelho (`Byte`, `Short`, `Integer`, `Long`, `Float`, `Double`, `Character`, `Boolean`). Enquanto primitivos guardam o valor bruto direto na **Stack** (rápidos e nunca nulos), Wrappers são **objetos na Heap**.",
          "Teste os **3 cenários interativos** abaixo para ver na prática o *Integer Cache* (`-128..127`) e o perigo do `null`:",
        ],
        visualDemo: "java-wrappers-memory",
        visualCaption: "Simulador Stack vs Heap — Alterne entre Integer 100, Integer 128 e Unboxing de null.",
        takeaway:
          "Use tipos primitivos (`int`, `double`, `boolean`) para variáveis locais e contas rápidas; use Wrappers (`Integer`, `Long`) quando `null` significar 'ausência de dado' (ex.: banco de dados/DTO) ou dentro de Generics (`List<Integer>`).",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "REGRAS DE OURO ANTI-BUG",
        title: "Como nunca cair em pegadinhas de Wrapper ou BigDecimal",
        paragraphs: [
          "Compare lado a lado os erros silenciosos que mais caem em provas técnicas e quebram sistemas financeiros:",
        ],
        compare: {
          avoidLabel: "Armadilhas Perigosas",
          avoid: `Integer a = 128, b = 128;
if (a == b) { ... } // false! Compara endereço na Heap
BigDecimal taxa = new BigDecimal(0.1); // leva lixo binário!`,
          preferLabel: "Padrão Profissional",
          prefer: `Integer a = 128, b = 128;
if (a.equals(b)) { ... } // true! Compara valor numérico
BigDecimal taxa = new BigDecimal("0.10"); // exatidão total`,
        },
        takeaway: "Objetos (`String`, `Integer`, `Long`) comparam valor com `.equals()`. E em `BigDecimal`, compare valor numérico com `.compareTo(...) == 0`!",
      },
    ],
    microCheck: {
      question: "Por que `Integer x = 100; Integer y = 100; (x == y)` dá `true`, mas com `128` dá `false`?",
      options: [
        "Porque o Java mantém um cache interno de objetos `Integer` apenas de `-128` a `127`; fora dessa faixa cria novos objetos na Heap",
        "Porque `Integer` só suporta números até 127",
        "Porque `==` em Java sempre falha para números pares",
      ],
      correctIndex: 0,
      explanation: "O *Integer Cache* reutiliza a mesma referência entre `-128` e `127`. Acima disso cada autoboxing aloca um novo objeto, exigindo `.equals()`.",
    },
  },

  "java:decisoes-condicionais": {
    estimatedMinutes: 6,
    heroTag: "Java 25 · Módulo 03",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "Ensinando o programa a tomar decisões (if / else)",
        paragraphs: [
          "Um sistema útil reage aos dados. Com `if`, `else if` e `else`, o Java testa condições de cima para baixo e executa **apenas o primeiro bloco verdadeiro**.",
          "Arraste a nota abaixo de 0 a 10 e veja em tempo real qual caminho do `if / else if / else` acende:",
        ],
        visualDemo: "java-conditionals",
        visualCaption: "Animação interativa — Altere a nota do aluno para ver o fluxo de decisão em tempo real.",
        takeaway:
          "Em uma cadeia `if / else if / else`, assim que uma condição dá `true`, todas as demais abaixo dela são ignoradas.",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "CURTO-CIRCUITO & SWITCH MODERNO",
        title: "Protegendo contra `null` com `&&` e usando `switch ->`",
        paragraphs: [
          "O operador `&&` avalia da esquerda para a direita e **para imediatamente** se o primeiro lado for `false` (curto-circuito). Já o `switch` moderno com seta (`->`) elimina o bug clássico de esquecer o `break`!",
        ],
        compare: {
          avoidLabel: "Quebra se texto for null / vaza case",
          avoid: `if (!texto.isBlank() && texto != null) { ... }
switch (plano) {
    case 1: taxa = 10; // esqueceu break!
    case 2: taxa = 20;
}`,
          preferLabel: "Curto-circuito seguro + Switch Expression",
          prefer: `if (texto != null && !texto.isBlank()) { ... }
int taxa = switch (plano) {
    case 1 -> 10;
    case 2 -> 20;
    default -> 30;
};`,
        },
        takeaway: "Sempre cheque `variavel != null` ANTES de chamar métodos nela dentro de um `&&`.",
      },
    ],
    microCheck: {
      question: "Por que `if (nome != null && !nome.isBlank())` não lança `NullPointerException` quando `nome` é `null`?",
      options: [
        "Porque o operador `&&` faz curto-circuito: vendo que `nome != null` é `false`, nem executa o lado direito",
        "Porque `isBlank()` aceita `null` nativamente",
        "Porque o `if` captura exceções automaticamente",
      ],
      correctIndex: 0,
      explanation: "No curto-circuito do `&&`, se a primeira expressão já é `false`, o resultado final nunca poderá ser `true`, então o Java pula a segunda expressão.",
    },
  },

  "java:classes-pilares-poo": {
    estimatedMinutes: 9,
    heroTag: "Java 25 · Módulo 04",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "MODELANDO O MUNDO REAL",
        title: "Classes, Objetos e os 4 Pilares da POO — antes das Coleções!",
        paragraphs: [
          "Uma **Classe** é a planta baixa (molde); um **Objeto** (`new Produto(...)`) é a casa construída na memória Heap com estado e comportamento próprios.",
          "Explore cada um dos **4 Pilares de POO** no palco interativo abaixo antes de escrever suas próprias classes do zero:",
        ],
        visualDemo: "java-oop-pillars",
        visualCaption: "Palco Interativo — Clique em Abstração, Encapsulamento, Herança e Polimorfismo.",
        takeaway:
          "Dominar Classes e POO agora fará total sentido quando chegarmos em Estruturas de Dados (`List<Produto>`, `Map<String, Cliente>`).",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "ENCAPSULAMENTO DE VERDADE",
        title: "Mais do que Getters e Setters: protegendo invariantes",
        paragraphs: [
          "Criar `setSaldo(double s)` que aceita qualquer valor negativo quebra o encapsulamento! Objetos profissionais validam regras no construtor e oferecem métodos de negócio claros (`depositar`, `sacar`):",
        ],
        compare: {
          avoidLabel: "Modelo Anêmico / Desprotegido",
          avoid: `Conta c = new Conta();
c.saldo = -5000.0; // estado inválido permitido!`,
          preferLabel: "Objeto Rico e Encapsulado",
          prefer: `Conta c = new Conta("Ana", BigDecimal.ZERO);
c.depositar(new BigDecimal("250.00"));
c.sacar(new BigDecimal("100.00")); // valida saldo antes!`,
        },
      },
    ],
    microCheck: {
      question: "Qual pilar da POO permite que `PagamentoPix` e `PagamentoCartao` implementem a mesma interface `MeioPagamento`, executando regras diferentes ao chamar `meio.pagar(valor)`?",
      options: ["Polimorfismo", "Unboxing", "Casting primitivo"],
      correctIndex: 0,
      explanation: "O Polimorfismo permite tratar objetos de tipos distintos através de um contrato comum, despachando a implementação específica em tempo de execução.",
    },
  },

  "java:lacos-repeticao": {
    estimatedMinutes: 5,
    heroTag: "Java 25 · Módulo 05",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "ETAPA INICIAL",
        title: "Repetindo tarefas sobre números e objetos (`for` e `while`)",
        paragraphs: [
          "Com classes e condicionais na mão, agora automatizamos repetições! O `for` tem 3 partes claras: **início**, **condição de continuidade** e **passo**.",
          "Clique em **Rodar laço** ou **Próxima volta** para inspecionar `i` e `soma` a cada iteração:",
        ],
        visualDemo: "java-loops",
        visualCaption: "Animação interativa — Acompanhe cada iteração do laço `for` acumulando a soma passo a passo.",
        takeaway:
          "Use `for` quando souber quantas voltas dar; use `while` quando repetir até uma condição de estado mudar.",
      },
      {
        id: "card-2",
        badge: "Card 02",
        stageNumber: "02",
        stageLabel: "PEGADINHA EM LOOPS",
        title: "Evite concatenar `String` com `+` dentro de laços grandes",
        paragraphs: [
          "Como `String` é imutável, fazer `relatorio += linha` 10.000 vezes cria 10.000 objetos descartáveis na Heap! Prefira `StringBuilder`:",
        ],
        compare: {
          avoidLabel: "Lento na memória (O(n²))",
          avoid: `String csv = "";
for (int i = 1; i <= 1000; i++) {
    csv += i + ","; // recria String inteira a cada volta
}`,
          preferLabel: "Rápido com StringBuilder (O(n))",
          prefer: `StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 1000; i++) {
    sb.append(i).append(",");
}
String csv = sb.toString();`,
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
  // TRILHA: JAVASCRIPT (PRIMITIVOS, COERÇÃO & POO)
  // ═══════════════════════════════════════════════════════════════════════════
  "js:primitivos-fundamentos": {
    estimatedMinutes: 6,
    heroTag: "Node.js · Módulo 01",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "OS 7 PRIMITIVOS DO JS",
        title: "Conhecendo os tipos reais antes de criar objetos",
        paragraphs: [
          "Mesmo tendo tipagem dinâmica, todo valor em JavaScript tem um tipo bem definido na memória. São **7 tipos primitivos imutáveis**: `number`, `bigint`, `string`, `boolean`, `undefined`, `null` e `symbol`.",
        ],
        flowSteps: [
          {
            badge: "const vs let",
            title: "Regra nº 1: `const` por padrão, `let` quando reatribuir",
            caption: "Aposente o `var`: ele vaza de blocos `if/for` e sofre hoisting confuso.",
            code: `const taxa = 0.15;
let tentativas = 0;
tentativas += 1;`,
          },
          {
            badge: "number & bigint",
            title: "De centavos a inteiros astronômicos",
            caption: "`number` guarda inteiros seguros até `9_007_199_254_740_991`. Acima disso, use `BigInt` com `n`!",
            code: `const preco = 49.9;
const idSnowflake = 9007199254740993n;`,
          },
          {
            badge: "undefined vs null",
            title: "Não inicializado vs Vazio intencional",
            caption: "`undefined` diz que nada foi atribuído ainda; `null` diz explicitamente 'este campo está vazio'.",
            code: `let cupom;               // undefined
const padrinho = null;   // vazio intencional`,
          },
        ],
        takeaway: "Comece dominando primitivos, operadores e `Number()`/`String()` explícitos antes de tocar em objetos.",
      },
    ],
    microCheck: {
      question: "Qual é a diferença semântica recomendada entre `undefined` e `null` em JavaScript?",
      options: [
        "`undefined` indica variável/propriedade ainda não definida; `null` representa ausência intencional de valor",
        "`null` só funciona para números e `undefined` só para textos",
        "São sinônimos idênticos inclusive no `===`",
      ],
      correctIndex: 0,
      explanation: "No JavaScript, `undefined === null` é `false`; usamos `null` quando queremos representar intencionalmente 'sem valor'.",
    },
  },

  "js:coercao-wrappers-pegadinhas": {
    estimatedMinutes: 7,
    heroTag: "Node.js · Módulo 02",
    cards: [
      {
        id: "card-1",
        badge: "Card 01",
        stageNumber: "01",
        stageLabel: "PEGADINHAS FAMOSAS DO MOTOR JS",
        title: "Coerção Implícita, Wrappers (`Boolean` vs `new Boolean`) e `NaN`",
        paragraphs: [
          "Quando você chama `'oi'.toUpperCase()`, o JS cria um **Wrapper temporário** por um instante e o descarta. Mas se você usar `new Boolean(false)`, cria um **Objeto** — e em JS todo objeto é *truthy*!",
        ],
        compare: {
          avoidLabel: "Armadilhas Clássicas de JS",
          avoid: `"10" + 5;                  // "105" (concatena!)
if (new Boolean(false)) {} // ENTRA no if! (é objeto)
if (valor == NaN) {}       // sempre false!`,
          preferLabel: "Código Blindado",
          prefer: `Number("10") + 5;          // 15 (soma real)
const ativo = Boolean(0);  // false (primitivo puro)
if (Number.isNaN(valor)) {} // checagem confiável`,
        },
        takeaway: "Use sempre `===`, converta entradas com `Number()` / `Boolean()` (sem `new`!) e cheque `NaN` com `Number.isNaN()`.",
      },
    ],
    microCheck: {
      question: "Por que `if (new Boolean(false))` executa o bloco verdadeiro em JavaScript?",
      options: [
        "Porque `new Boolean(...)` cria um objeto Wrapper na memória, e todo objeto em JS é avaliado como truthy",
        "Porque `false` em JavaScript equivale a `1`",
        "Porque `if` ignora booleanos",
      ],
      correctIndex: 0,
      explanation: "Nunca use `new` com `Boolean`, `Number` ou `String`! Chame `Boolean(valor)` como função simples para obter um booleano primitivo.",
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
