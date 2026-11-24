export type IntroActivityKind =
  | "classify"
  | "memory-sim"
  | "http-sim"
  | "algorithm-builder";

export interface ClassifyCategory {
  id: string;
  label: string;
  subtitle: string;
  accent: "sky" | "emerald" | "violet" | "amber";
}

export interface ClassifyItem {
  id: string;
  text: string;
  correctCategoryId: string;
  explanation: string;
}

export interface MemoryStep {
  instruction: string;
  description: string;
  ram: Array<{ name: string; value: string; changed?: boolean }>;
  disk: Array<{ name: string; value: string; changed?: boolean }>;
  highlightNote: string;
}

export interface HttpSimEndpoint {
  id: string;
  method: "GET";
  path: string;
  label: string;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  bodyJson: string;
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
}

export interface AlgorithmStepBlock {
  id: string;
  label: string;
  detail: string;
}

export interface AlgorithmDeskTest {
  id: string;
  label: string;
  inputValue: number;
  expectedDiscountApplied: boolean;
  expectedFinalValue: number;
  explanation: string;
}

export interface IntroLessonConfig {
  slug: string;
  moduleNumber: 1 | 2 | 3 | 4;
  moduleTitle: string;
  title: string;
  analogyTitle: string;
  analogyText: string;
  keyTakeaways: string[];
  activityKind: IntroActivityKind;
  activityTitle: string;
  activityPrompt: string;
  classify?: {
    categories: ClassifyCategory[];
    items: ClassifyItem[];
  };
  memorySim?: {
    steps: MemoryStep[];
    powerLossQuestion: string;
    powerLossOptions: string[];
    powerLossCorrectIndex: number;
    powerLossExplanation: string;
  };
  httpSim?: {
    baseUrl: string;
    endpoints: HttpSimEndpoint[];
  };
  algorithmBuilder?: {
    correctOrder: string[];
    blocks: AlgorithmStepBlock[];
    deskTests: AlgorithmDeskTest[];
  };
}

export const INTRO_LESSONS: Record<string, IntroLessonConfig> = {
  ex01: {
    slug: "ex01",
    moduleNumber: 1,
    moduleTitle: "Módulo 1 — Conhecendo a programação",
    title: "O que é programação, softwares e aplicações",
    analogyTitle: "Analogia: A receita de cozinha precisa",
    analogyText:
      "Programar é escrever instruções claras, sem ambiguidade, para que uma máquina execute uma tarefa. Assim como um chef segue uma receita passo a passo, um software transforma entradas (cliques, textos, pagamentos) em resultados úteis.",
    keyTakeaways: [
      "Software é o conjunto de instruções; hardware é a parte física que as executa.",
      "Aplicações podem ser Web (navegador), Desktop (instaladas no PC) ou Mobile (celulares).",
      "Um sistema nasce de um problema real, passa por planejamento, código, testes e evolução contínua.",
    ],
    activityKind: "classify",
    activityTitle: "Classifique cada exemplo de aplicação",
    activityPrompt:
      "Associe cada situação do dia a dia ao tipo de aplicação correspondente: Web, Desktop ou Mobile.",
    classify: {
      categories: [
        { id: "web", label: "Web", subtitle: "Roda direto no navegador via URL", accent: "sky" },
        { id: "desktop", label: "Desktop", subtitle: "Instalado no Windows, macOS ou Linux", accent: "violet" },
        { id: "mobile", label: "Mobile", subtitle: "Feito para smartphones e tablets", accent: "emerald" },
      ],
      items: [
        {
          id: "w1",
          text: "Acessar o portal de notas da faculdade digitando um endereço no Chrome",
          correctCategoryId: "web",
          explanation: "Não exige instalação local; roda no navegador via HTTP/HTTPS.",
        },
        {
          id: "m1",
          text: "Usar o GPS e a câmera do celular para pedir uma corrida ou pagar por QR Code",
          correctCategoryId: "mobile",
          explanation: "Aproveita sensores nativos do smartphone (GPS, câmera, notificações push).",
        },
        {
          id: "d1",
          text: "Editar vídeos pesados em 4K usando um programa instalado que acessa toda a GPU do computador",
          correctCategoryId: "desktop",
          explanation: "Aplicações Desktop têm acesso direto aos recursos locais de CPU, disco e GPU.",
        },
        {
          id: "w2",
          text: "Preencher uma planilha colaborativa online com sua equipe em tempo real no navegador",
          correctCategoryId: "web",
          explanation: "Funciona em qualquer sistema operacional bastando ter navegador e internet.",
        },
      ],
    },
  },

  ex02: {
    slug: "ex02",
    moduleNumber: 1,
    moduleTitle: "Módulo 1 — Conhecendo a programação",
    title: "Frontend, Backend e Banco de Dados (Analogia do Restaurante)",
    analogyTitle: "Analogia: O Restaurante Completo",
    analogyText:
      "Em um restaurante, o salão e o cardápio são o Frontend (o que o cliente vê e interage). A cozinha onde os pratos são preparados seguindo regras é o Backend (processamento e regras de negócio). A despensa e a geladeira onde os ingredientes ficam guardados são o Banco de Dados.",
    keyTakeaways: [
      "Frontend cuida da interface visual, botões, formulários e experiência do usuário.",
      "Backend valida regras de negócio, autenticação, cálculos e coordena o sistema.",
      "Banco de Dados armazena informações de forma organizada e durável.",
    ],
    activityKind: "classify",
    activityTitle: "Mapeie o Sistema de Pedidos na Analogia do Restaurante",
    activityPrompt:
      "Em um aplicativo de delivery de comida, identifique se cada responsabilidade pertence ao Frontend (Cardápio/Interface), Backend (Cozinha/Processamento) ou Banco de Dados (Estoque/Armazenamento).",
    classify: {
      categories: [
        { id: "frontend", label: "Frontend", subtitle: "Cardápio / Interface do usuário", accent: "sky" },
        { id: "backend", label: "Backend", subtitle: "Cozinha / Regras e processamento", accent: "amber" },
        { id: "database", label: "Banco de Dados", subtitle: "Estoque / Informações armazenadas", accent: "violet" },
      ],
      items: [
        {
          id: "f1",
          text: "Exibir fotos dos lanches, preços e o botão verde 'Finalizar Pedido' na tela",
          correctCategoryId: "frontend",
          explanation: "Tudo o que o usuário vê e clica faz parte do Frontend.",
        },
        {
          id: "b1",
          text: "Verificar se o cupom de desconto ainda é válido e calcular o valor final com frete",
          correctCategoryId: "backend",
          explanation: "Regras de negócio sensíveis (como cupons e preços) devem ser validadas no Backend.",
        },
        {
          id: "db1",
          text: "Guardar o histórico de pedidos, endereços cadastrados e saldo de estoque de cada item",
          correctCategoryId: "database",
          explanation: "Dados que precisam sobreviver após fechar o app ficam no Banco de Dados.",
        },
        {
          id: "b2",
          text: "Conferir se a senha do cliente está correta antes de liberar o acesso à conta",
          correctCategoryId: "backend",
          explanation: "Autenticação e segurança acontecem no servidor (Backend).",
        },
        {
          id: "f2",
          text: "Mostrar um alerta vermelho na tela quando o usuário esquece de preencher o CEP",
          correctCategoryId: "frontend",
          explanation: "Feedback visual imediato na tela é responsabilidade do Frontend.",
        },
      ],
    },
  },

  ex03: {
    slug: "ex03",
    moduleNumber: 1,
    moduleTitle: "Módulo 1 — Conhecendo a programação",
    title: "Linguagens, Bibliotecas, Frameworks e Áreas de Atuação",
    analogyTitle: "Analogia: Idioma, Caixa de Ferramentas e Planta da Casa",
    analogyText:
      "A linguagem de programação é o idioma (Java, JavaScript, Python). Uma biblioteca é uma ferramenta pronta que você chama quando precisa (como uma furadeira). Um framework é a estrutura inteira da obra que organiza onde cada peça se encaixa (como Spring Boot ou Next.js).",
    keyTakeaways: [
      "Você não precisa aprender todas as linguagens de uma vez — domine bem os fundamentos em uma.",
      "Bibliotecas resolvem tarefas pontuais; frameworks definem a estrutura do projeto.",
      "Existem diversas áreas: Frontend, Backend, Full-Stack, Dados, QA, DevOps e Segurança.",
    ],
    activityKind: "classify",
    activityTitle: "Diferencie Linguagem, Biblioteca e Framework",
    activityPrompt:
      "Classifique cada item abaixo para consolidar a diferença entre linguagem, biblioteca e framework.",
    classify: {
      categories: [
        { id: "lang", label: "Linguagem", subtitle: "O idioma base do código", accent: "sky" },
        { id: "lib", label: "Biblioteca", subtitle: "Peça pronta que você chama", accent: "emerald" },
        { id: "fw", label: "Framework", subtitle: "Estrutura completa que guia o projeto", accent: "violet" },
      ],
      items: [
        {
          id: "l1",
          text: "Java, JavaScript e Python",
          correctCategoryId: "lang",
          explanation: "São linguagens de programação com sintaxe e regras próprias.",
        },
        {
          id: "lib1",
          text: "Um pacote focado apenas em formatar datas ou gerar gráficos",
          correctCategoryId: "lib",
          explanation: "Uma biblioteca resolve um problema específico e você decide quando chamá-la.",
        },
        {
          id: "fw1",
          text: "Spring Boot ou Next.js organizando rotas, ciclo de vida e estrutura de pastas",
          correctCategoryId: "fw",
          explanation: "Frameworks fornecem uma arquitetura opinativa pronta para construir aplicações inteiras.",
        },
        {
          id: "lib2",
          text: "Um conjunto de ícones SVG prontos para importar nos botões da tela",
          correctCategoryId: "lib",
          explanation: "É um recurso reutilizável sob demanda, típico de uma biblioteca.",
        },
      ],
    },
  },

  ex04: {
    slug: "ex04",
    moduleNumber: 2,
    moduleTitle: "Módulo 2 — Como um computador funciona",
    title: "Hardware, Software, Processador, Bits e Bytes",
    analogyTitle: "Analogia: Interruptores de luz (0 e 1)",
    analogyText:
      "No nível mais baixo, um computador só entende eletricidade desligada (0) ou ligada (1) — isso é um bit. Juntando 8 bits formamos 1 byte, capaz de representar uma letra como 'A'. O processador (CPU) executa bilhões dessas instruções simples por segundo.",
    keyTakeaways: [
      "1 bit = 0 ou 1; 1 byte = 8 bits (256 combinações possíveis).",
      "A CPU busca instruções, decodifica e executa operações matemáticas e lógicas.",
      "Tudo no computador (texto, foto, música, vídeo) vira sequências de bits.",
    ],
    activityKind: "classify",
    activityTitle: "Hardware vs. Software vs. Representação de Dados",
    activityPrompt:
      "Separe cada conceito entre Hardware (peça física), Software (instruções lógicas) e Unidade/Dado digital.",
    classify: {
      categories: [
        { id: "hw", label: "Hardware", subtitle: "Componente físico palpável", accent: "amber" },
        { id: "sw", label: "Software", subtitle: "Programas e instruções", accent: "sky" },
        { id: "data", label: "Dados / Bits", subtitle: "Unidade de informação digital", accent: "emerald" },
      ],
      items: [
        {
          id: "h1",
          text: "Processador (CPU), pente de memória RAM e SSD",
          correctCategoryId: "hw",
          explanation: "São peças físicas eletrônicas dentro do computador.",
        },
        {
          id: "s1",
          text: "Sistema operacional, navegador e editor de código",
          correctCategoryId: "sw",
          explanation: "São programas formados por instruções executadas pelo hardware.",
        },
        {
          id: "d1",
          text: "1 Byte formado por 8 bits (ex.: 01000001 representando a letra 'A')",
          correctCategoryId: "data",
          explanation: "Bits e bytes são as unidades básicas que representam toda informação digital.",
        },
        {
          id: "d2",
          text: "Kilobyte (KB), Megabyte (MB) e Gigabyte (GB) medindo o tamanho de um arquivo",
          correctCategoryId: "data",
          explanation: "São múltiplos de bytes usados para medir capacidade e tamanho de dados.",
        },
      ],
    },
  },

  ex05: {
    slug: "ex05",
    moduleNumber: 2,
    moduleTitle: "Módulo 2 — Como um computador funciona",
    title: "Memória RAM vs. Armazenamento Persistente (Simulador)",
    analogyTitle: "Analogia: Mesa de trabalho vs. Arquivo de gavetas",
    analogyText:
      "A Memória RAM é a sua mesa de trabalho: super rápida para manipular o que você está usando agora, mas se a luz acabar tudo que não foi guardado some. O SSD/HD (armazenamento) é o armário com pastas: um pouco mais lento, mas preserva os arquivos mesmo com o computador desligado.",
    keyTakeaways: [
      "RAM é volátil e muito rápida: guarda programas abertos e variáveis em execução.",
      "SSD/HD é persistente: guarda documentos, fotos e bancos de dados mesmo sem energia.",
      "Salvar um arquivo significa copiar dados da RAM para o armazenamento persistente.",
    ],
    activityKind: "memory-sim",
    activityTitle: "Simulador: Acompanhe Instruções na RAM e no Disco",
    activityPrompt:
      "Execute cada instrução passo a passo, observe o que muda na Memória RAM e no Armazenamento (SSD), e depois simule uma queda de energia!",
    memorySim: {
      steps: [
        {
          instruction: "1. Abrir aplicativo de Notas",
          description: "O Sistema Operacional carrega o programa do SSD para a Memória RAM.",
          ram: [{ name: "app_notas", value: "aberto (ativo)", changed: true }],
          disk: [{ name: "notas_anteriores.txt", value: "'Lista de compras'" }],
          highlightNote: "Programas em execução sempre rodam na RAM por causa da velocidade.",
        },
        {
          instruction: "2. Digitar 'Estudar lógica às 19h' (sem salvar)",
          description: "O novo texto existe apenas na memória temporária (RAM).",
          ram: [
            { name: "app_notas", value: "aberto (ativo)" },
            { name: "rascunho_atual", value: "'Estudar lógica às 19h'", changed: true },
          ],
          disk: [{ name: "notas_anteriores.txt", value: "'Lista de compras'" }],
          highlightNote: "Atenção! O texto novo ainda NÃO foi gravado no SSD.",
        },
        {
          instruction: "3. Clicar em 'Salvar' (Ctrl+S)",
          description: "O sistema copia o rascunho da RAM para um arquivo permanente no SSD.",
          ram: [
            { name: "app_notas", value: "aberto (ativo)" },
            { name: "rascunho_atual", value: "'Estudar lógica às 19h'" },
          ],
          disk: [
            { name: "notas_anteriores.txt", value: "'Lista de compras'" },
            { name: "agenda.txt", value: "'Estudar lógica às 19h'", changed: true },
          ],
          highlightNote: "Agora o conteúdo está seguro no armazenamento persistente!",
        },
        {
          instruction: "4. Criar variável temporária 'contador = 3' (sem salvar)",
          description: "Um valor temporário de cálculo fica somente na RAM.",
          ram: [
            { name: "app_notas", value: "aberto (ativo)" },
            { name: "rascunho_atual", value: "'Estudar lógica às 19h'" },
            { name: "contador", value: "3", changed: true },
          ],
          disk: [
            { name: "notas_anteriores.txt", value: "'Lista de compras'" },
            { name: "agenda.txt", value: "'Estudar lógica às 19h'" },
          ],
          highlightNote: "Pronto! Agora clique em 'Simular queda de energia' para ver o que sobrevive.",
        },
      ],
      powerLossQuestion:
        "Após a queda de energia e reinício do computador, o que permaneceu intacto?",
      powerLossOptions: [
        "Apenas os arquivos salvos no Armazenamento/SSD (notas_anteriores.txt e agenda.txt)",
        "Tudo que estava na Memória RAM, incluindo o contador = 3",
        "Nada — tanto a RAM quanto o SSD apagam tudo quando falta energia",
      ],
      powerLossCorrectIndex: 0,
      powerLossExplanation:
        "Exato! A RAM é volátil e zera sem energia; já o SSD/HD é persistente e mantém os arquivos salvos.",
    },
  },

  ex06: {
    slug: "ex06",
    moduleNumber: 2,
    moduleTitle: "Módulo 2 — Como um computador funciona",
    title: "Sistema Operacional, Arquivos, Terminal e Execução de Código",
    analogyTitle: "Analogia: O Maestro da Orquestra",
    analogyText:
      "O Sistema Operacional (Windows, Linux, macOS) é o maestro: decide qual programa usa o processador, organiza pastas/extensões e controla permissões. Já o terminal é a conversa direta por texto com esse maestro, sem precisar de janelas.",
    keyTakeaways: [
      "Extensões (.java, .js, .html, .json, .pdf) indicam o formato e como o arquivo deve ser tratado.",
      "Código-fonte é o texto legível por humanos; compiladores/interpretadores traduzem isso para a máquina.",
      "Um programa em execução na memória é chamado de processo.",
    ],
    activityKind: "algorithm-builder",
    activityTitle: "Ordene o ciclo de vida do Código-Fonte até a Execução",
    activityPrompt:
      "Coloque as etapas na ordem correta de como um código escrito por um desenvolvedor chega a rodar como um processo no computador.",
    algorithmBuilder: {
      correctOrder: ["write", "save", "translate", "process"],
      blocks: [
        {
          id: "translate",
          label: "Compilação ou Interpretação",
          detail: "Traduz o código-fonte humano em instruções que a máquina consegue executar.",
        },
        {
          id: "write",
          label: "Escrever o Código-Fonte",
          detail: "O desenvolvedor escreve as instruções em um editor (ex.: arquivo .java ou .js).",
        },
        {
          id: "process",
          label: "Execução como Processo na RAM",
          detail: "O Sistema Operacional carrega o programa na memória e a CPU executa as instruções.",
        },
        {
          id: "save",
          label: "Salvar o Arquivo com Extensão",
          detail: "O código é salvo no armazenamento com sua extensão correta (ex.: Main.java).",
        },
      ],
      deskTests: [
        {
          id: "t1",
          label: "Qual é o papel da extensão .json ou .java?",
          inputValue: 1,
          expectedDiscountApplied: true,
          expectedFinalValue: 1,
          explanation: "Extensões identificam o formato do arquivo para editores, compiladores e o sistema operacional.",
        },
      ],
    },
  },

  ex07: {
    slug: "ex07",
    moduleNumber: 3,
    moduleTitle: "Módulo 3 — Como funciona a internet",
    title: "Redes, Cliente e Servidor, IP, DNS e Portas",
    analogyTitle: "Analogia: Agenda telefônica e ramais de um prédio",
    analogyText:
      "O domínio (formacaodev.com.br) é o nome fácil de lembrar. O DNS é a agenda que traduz esse nome para o Endereço IP (o endereço numérico do servidor). A porta (80, 443, 8080) é o número do apartamento/ramal onde o serviço específico atende.",
    keyTakeaways: [
      "Cliente (navegador/app) faz pedidos; Servidor processa e devolve respostas.",
      "DNS traduz nomes amigáveis (domínios) em endereços IP.",
      "Portas permitem que vários serviços rodem no mesmo servidor sem conflito.",
    ],
    activityKind: "classify",
    activityTitle: "Conecte cada peça da Internet ao seu papel",
    activityPrompt:
      "Associe cada elemento da rede ao conceito correto: Cliente, DNS, Endereço IP ou Porta.",
    classify: {
      categories: [
        { id: "cliente", label: "Cliente", subtitle: "Quem inicia o pedido", accent: "sky" },
        { id: "dns", label: "DNS", subtitle: "Tradutor de domínio → IP", accent: "emerald" },
        { id: "ip", label: "Endereço IP", subtitle: "Identificador numérico na rede", accent: "violet" },
        { id: "porta", label: "Porta", subtitle: "Canal/serviço específico no servidor", accent: "amber" },
      ],
      items: [
        {
          id: "n1",
          text: "O navegador Chrome no seu notebook pedindo a página inicial de um site",
          correctCategoryId: "cliente",
          explanation: "O navegador atua como cliente iniciando requisições ao servidor.",
        },
        {
          id: "n2",
          text: "O sistema que descobre que 'api.loja.com' corresponde a '172.67.142.10'",
          correctCategoryId: "dns",
          explanation: "DNS (Domain Name System) resolve nomes de domínio em endereços IP.",
        },
        {
          id: "n3",
          text: "O número '192.168.1.15' ou '200.147.35.149' que localiza uma máquina na rede",
          correctCategoryId: "ip",
          explanation: "O endereço IP identifica um dispositivo na rede local ou na internet.",
        },
        {
          id: "n4",
          text: "O número 443 (HTTPS) ou 5432 (PostgreSQL) indicando qual serviço atenderá o pedido",
          correctCategoryId: "porta",
          explanation: "Portas direcionam o tráfego ao processo certo dentro do servidor.",
        },
      ],
    },
  },

  ex08: {
    slug: "ex08",
    moduleNumber: 3,
    moduleTitle: "Módulo 3 — Como funciona a internet",
    title: "Simulador HTTP — Requisições GET e Respostas (200, 404, 403, 500)",
    analogyTitle: "Analogia: Carta registrada com código de resposta",
    analogyText:
      "Toda vez que você abre um site ou app, o cliente envia uma Requisição HTTP (como GET /produtos) e o servidor devolve uma Resposta com um código numérico (200 = deu tudo certo, 404 = não encontrado, 403 = acesso proibido, 500 = erro interno no servidor) e dados em JSON.",
    keyTakeaways: [
      "2xx indica sucesso (200 OK).",
      "4xx indica problema no pedido do cliente (403 Proibido, 404 Não Encontrado).",
      "5xx indica falha inesperada no servidor (500 Internal Server Error).",
    ],
    activityKind: "http-sim",
    activityTitle: "Simulador HTTP Interativo",
    activityPrompt:
      "Dispare cada requisição GET abaixo, inspecione o código HTTP e o JSON retornado, e explique o significado de cada resultado para concluir a atividade.",
    httpSim: {
      baseUrl: "https://api.loja-exemplo.dev",
      endpoints: [
        {
          id: "ep-200",
          method: "GET",
          path: "/produtos/10",
          label: "Buscar produto existente",
          status: 200,
          statusText: "OK",
          headers: {
            "content-type": "application/json; charset=utf-8",
            "x-response-time": "18ms",
          },
          bodyJson: JSON.stringify(
            {
              id: 10,
              nome: "Teclado Mecânico ABNT2",
              preco: 249.9,
              emEstoque: true,
            },
            null,
            2
          ),
          question: "O que significa o status 200 OK retornado pelo servidor?",
          options: [
            "A requisição foi processada com sucesso e o JSON do produto foi entregue.",
            "O produto não existe no banco de dados.",
            "O servidor caiu por falta de memória.",
          ],
          correctOptionIndex: 0,
          explanation: "200 OK é a resposta padrão de sucesso para requisições GET.",
        },
        {
          id: "ep-404",
          method: "GET",
          path: "/produtos/9999",
          label: "Buscar produto inexistente",
          status: 404,
          statusText: "Not Found",
          headers: {
            "content-type": "application/json; charset=utf-8",
            "x-response-time": "9ms",
          },
          bodyJson: JSON.stringify(
            {
              erro: "PRODUTO_NAO_ENCONTRADO",
              mensagem: "Nenhum produto com id 9999 foi localizado.",
            },
            null,
            2
          ),
          question: "Por que o servidor respondeu com 404 Not Found?",
          options: [
            "O cliente não tem permissão de administrador.",
            "O recurso solicitado (/produtos/9999) não existe no servidor.",
            "A internet do usuário foi desconectada.",
          ],
          correctOptionIndex: 1,
          explanation: "404 Not Found indica que a rota ou o registro pedido não foi encontrado.",
        },
        {
          id: "ep-403",
          method: "GET",
          path: "/admin/relatorio-financeiro",
          label: "Acessar área restrita sem permissão",
          status: 403,
          statusText: "Forbidden",
          headers: {
            "content-type": "application/json; charset=utf-8",
            "x-response-time": "7ms",
          },
          bodyJson: JSON.stringify(
            {
              erro: "ACESSO_NEGADO",
              mensagem: "Seu usuário não possui permissão de administrador para este recurso.",
            },
            null,
            2
          ),
          question: "Qual é a diferença do 403 Forbidden em relação ao 404?",
          options: [
            "O recurso existe, mas o servidor recusou o acesso por falta de permissão.",
            "O servidor encontrou o recurso e devolveu os dados normalmente.",
            "Houve um erro de sintaxe no navegador.",
          ],
          correctOptionIndex: 0,
          explanation: "403 Forbidden significa que o servidor entendeu o pedido, mas proibiu o acesso.",
        },
        {
          id: "ep-500",
          method: "GET",
          path: "/relatorios/vendas-hoje",
          label: "Simular falha inesperada no servidor",
          status: 500,
          statusText: "Internal Server Error",
          headers: {
            "content-type": "application/json; charset=utf-8",
            "x-request-id": "req_8f21a9",
          },
          bodyJson: JSON.stringify(
            {
              erro: "ERRO_INTERNO",
              mensagem: "Falha ao conectar ao banco de dados. Tente novamente em instantes.",
            },
            null,
            2
          ),
          question: "De quem é a responsabilidade quando ocorre um erro 500?",
          options: [
            "Do usuário que digitou o endereço errado.",
            "Do servidor (backend/infraestrutura), que falhou inesperadamente ao processar o pedido.",
            "Do teclado ou monitor do usuário.",
          ],
          correctOptionIndex: 1,
          explanation: "Códigos 5xx (como 500) indicam falha interna no lado do servidor.",
        },
      ],
    },
  },

  ex09: {
    slug: "ex09",
    moduleNumber: 3,
    moduleTitle: "Módulo 3 — Como funciona a internet",
    title: "HTTPS, Navegadores, Hospedagem e Computação em Nuvem",
    analogyTitle: "Analogia: Carta aberta vs. Malote lacrado + Energia elétrica",
    analogyText:
      "HTTP puro é como enviar um cartão-postal aberto: quem passar pelo caminho pode ler. HTTPS coloca a mensagem em um malote criptografado (TLS). Já a Computação em Nuvem é como a energia elétrica: em vez de comprar um gerador próprio, você usa servidores sob demanda.",
    keyTakeaways: [
      "HTTPS criptografa os dados em trânsito entre navegador e servidor (essencial para senhas e pagamentos).",
      "Hospedagem é onde seu site/API fica ligado 24h por dia acessível ao público.",
      "Computação em Nuvem permite escalar recursos sob demanda (ex.: Vercel, Cloud Run, AWS, GCP).",
    ],
    activityKind: "classify",
    activityTitle: "Identifique o conceito certo de Web & Nuvem",
    activityPrompt:
      "Classifique cada cenário entre HTTPS/Segurança, Navegador ou Hospedagem/Nuvem.",
    classify: {
      categories: [
        { id: "https", label: "HTTPS / Segurança", subtitle: "Criptografia em trânsito", accent: "emerald" },
        { id: "browser", label: "Navegador", subtitle: "Renderiza HTML/CSS/JS no cliente", accent: "sky" },
        { id: "cloud", label: "Hospedagem / Nuvem", subtitle: "Servidores 24h sob demanda", accent: "violet" },
      ],
      items: [
        {
          id: "c1",
          text: "Impedir que alguém na mesma rede Wi-Fi pública leia sua senha ao fazer login",
          correctCategoryId: "https",
          explanation: "HTTPS usa criptografia TLS para proteger os dados durante o tráfego na rede.",
        },
        {
          id: "c2",
          text: "Interpretar arquivos HTML, aplicar estilos CSS e executar JavaScript na tela do aluno",
          correctCategoryId: "browser",
          explanation: "O navegador é o motor que transforma código web na interface interativa.",
        },
        {
          id: "c3",
          text: "Aumentar automaticamente o número de servidores durante uma Black Friday e reduzir à noite",
          correctCategoryId: "cloud",
          explanation: "Elasticidade sob demanda é uma das principais vantagens da computação em nuvem.",
        },
        {
          id: "c4",
          text: "Manter uma API acessível globalmente 24 horas sem deixar o seu computador pessoal ligado",
          correctCategoryId: "cloud",
          explanation: "Servidores em nuvem garantem disponibilidade contínua e infraestrutura gerenciada.",
        },
      ],
    },
  },

  ex10: {
    slug: "ex10",
    moduleNumber: 4,
    moduleTitle: "Módulo 4 — Lógica antes do código",
    title: "Algoritmos, Entrada/Processamento/Saída e Decomposição",
    analogyTitle: "Analogia: Liquidificador (Ingredientes → Bater → Vitamina)",
    analogyText:
      "Quase todo problema computacional segue o mesmo padrão: você recebe uma Entrada (dados), executa um Processamento (regras/cálculos) e produz uma Saída (resultado). Quando o problema é grande, a decomposição o divide em problemas menores e fáceis de resolver.",
    keyTakeaways: [
      "Algoritmo é uma sequência finita e ordenada de passos para resolver um problema.",
      "Todo algoritmo tem Entrada, Processamento e Saída.",
      "Decomposição significa quebrar um problema complexo em partes pequenas e gerenciáveis.",
    ],
    activityKind: "classify",
    activityTitle: "Separe Entrada, Processamento e Saída",
    activityPrompt:
      "Considere um caixa eletrônico de banco. Classifique cada ação em Entrada, Processamento ou Saída.",
    classify: {
      categories: [
        { id: "entrada", label: "Entrada", subtitle: "Dados fornecidos ao sistema", accent: "sky" },
        { id: "proc", label: "Processamento", subtitle: "Regras, verificações e cálculos", accent: "amber" },
        { id: "saida", label: "Saída", subtitle: "Resultado entregue ao usuário", accent: "emerald" },
      ],
      items: [
        {
          id: "e1",
          text: "O cliente digita a senha e informa que deseja sacar R$ 200",
          correctCategoryId: "entrada",
          explanation: "São os dados fornecidos pelo usuário para iniciar a operação.",
        },
        {
          id: "p1",
          text: "O sistema verifica se a senha confere e se o saldo em conta é maior ou igual a R$ 200",
          correctCategoryId: "proc",
          explanation: "Validações e comparações fazem parte do processamento lógico.",
        },
        {
          id: "p2",
          text: "Subtrair R$ 200 do saldo atual da conta do cliente",
          correctCategoryId: "proc",
          explanation: "Cálculo interno que atualiza o estado da conta.",
        },
        {
          id: "s1",
          text: "Entregar as notas de dinheiro e exibir o comprovante com o novo saldo na tela",
          correctCategoryId: "saida",
          explanation: "É o resultado final visível entregue ao usuário.",
        },
      ],
    },
  },

  ex11: {
    slug: "ex11",
    moduleNumber: 4,
    moduleTitle: "Módulo 4 — Lógica antes do código",
    title: "Decisões, Repetições, Fluxogramas e Identificação de Erros",
    analogyTitle: "Analogia: Placa de desvio na estrada e volta na pista",
    analogyText:
      "Tomada de decisão (SE / SENÃO) é uma bifurcação na estrada: dependendo de uma condição, o programa segue um caminho diferente. Repetição (ENQUANTO / PARA CADA) é dar voltas em uma tarefa até atingir um objetivo, evitando repetir o mesmo passo manualmente.",
    keyTakeaways: [
      "Decisões (condicionais) avaliam se uma afirmação é verdadeira ou falsa.",
      "Repetições (loops) automatizam tarefas sobre vários itens (ex.: somar todos os produtos do carrinho).",
      "Testar casos de borda (como exatamente 0 ou o valor limite) revela a maioria dos bugs lógicos.",
    ],
    activityKind: "classify",
    activityTitle: "Qual estrutura lógica resolve cada situação?",
    activityPrompt:
      "Escolha se cada cenário exige Sequência simples, Tomada de Decisão (SE/SENÃO) ou Repetição (Loop).",
    classify: {
      categories: [
        { id: "seq", label: "Sequência", subtitle: "Passos fixos um após o outro", accent: "sky" },
        { id: "dec", label: "Decisão (SE/SENÃO)", subtitle: "Escolher caminho por condição", accent: "amber" },
        { id: "rep", label: "Repetição (Loop)", subtitle: "Repetir ação para vários itens", accent: "violet" },
      ],
      items: [
        {
          id: "r1",
          text: "Se a nota do aluno for maior ou igual a 7, exibir 'Aprovado'; senão, exibir 'Recuperação'",
          correctCategoryId: "dec",
          explanation: "Há uma condição com dois caminhos possíveis — clássico SE/SENÃO.",
        },
        {
          id: "r2",
          text: "Percorrer todos os 15 itens do carrinho de compras somando o preço de cada um",
          correctCategoryId: "rep",
          explanation: "A mesma operação (somar preço) se repete para cada item da lista.",
        },
        {
          id: "r3",
          text: "Ler o nome do usuário e exibir 'Bem-vindo, <nome>' na tela",
          correctCategoryId: "seq",
          explanation: "São passos diretos em sequência, sem desvio nem repetição.",
        },
        {
          id: "r4",
          text: "Continuar pedindo a senha enquanto o usuário digitar errado (até 3 tentativas)",
          correctCategoryId: "rep",
          explanation: "Repetição controlada por condição de parada (ENQUANTO).",
        },
      ],
    },
  },

  ex12: {
    slug: "ex12",
    moduleNumber: 4,
    moduleTitle: "Módulo 4 — Lógica antes do código",
    title: "Desafio Final: Algoritmo do Desconto de 10% (Sem Código)",
    analogyTitle: "Critério de conclusão da Etapa 0",
    analogyText:
      "Uma loja concede 10% de desconto em compras A PARTIR de R$ 100. Antes de escrever qualquer linha de Java ou JavaScript, você vai montar a ordem lógica do algoritmo e fazer o teste de mesa com valores abaixo, exatamente igual e acima do limite!",
    keyTakeaways: [
      "'A partir de R$ 100' significa valor >= 100 (o valor 100 TEM desconto!).",
      "Testar o valor exatamente no limite (R$ 100) evita o bug clássico de usar '>' em vez de '>='.",
      "Com a lógica clara, traduzir depois para Java, JS ou Python fica muito mais natural.",
    ],
    activityKind: "algorithm-builder",
    activityTitle: "Monte o Algoritmo da Loja + Teste de Mesa",
    activityPrompt:
      "1) Ordene os 5 passos do algoritmo de desconto de 10% para compras a partir de R$ 100. 2) Em seguida, valide o teste de mesa para R$ 80, R$ 100 e R$ 150.",
    algorithmBuilder: {
      correctOrder: ["inicio", "ler", "decidir", "exibir", "fim"],
      blocks: [
        {
          id: "exibir",
          label: "Exibir o valor final a pagar",
          detail: "Saída: mostrar ao cliente o total com ou sem desconto aplicado.",
        },
        {
          id: "inicio",
          label: "Início do algoritmo",
          detail: "Ponto de partida do fluxo de execução.",
        },
        {
          id: "decidir",
          label: "SE valor >= 100 ENTÃO aplicar 10% de desconto (valor × 0,90) SENÃO manter valor",
          detail: "Processamento com tomada de decisão usando o limite inclusivo (>=).",
        },
        {
          id: "fim",
          label: "Fim do algoritmo",
          detail: "Encerramento do fluxo após entregar a saída.",
        },
        {
          id: "ler",
          label: "Ler o valor total da compra",
          detail: "Entrada: receber o valor informado pelo caixa (ex.: R$ 80, R$ 100 ou R$ 150).",
        },
      ],
      deskTests: [
        {
          id: "abaixo",
          label: "Compra de R$ 80,00 (abaixo do limite)",
          inputValue: 80,
          expectedDiscountApplied: false,
          expectedFinalValue: 80,
          explanation: "80 < 100 → condição falsa → não aplica desconto → total R$ 80,00.",
        },
        {
          id: "limite",
          label: "Compra de R$ 100,00 (exatamente no limite)",
          inputValue: 100,
          expectedDiscountApplied: true,
          expectedFinalValue: 90,
          explanation: "100 >= 100 → condição verdadeira ('a partir de R$ 100') → 10% off → total R$ 90,00.",
        },
        {
          id: "acima",
          label: "Compra de R$ 150,00 (acima do limite)",
          inputValue: 150,
          expectedDiscountApplied: true,
          expectedFinalValue: 135,
          explanation: "150 >= 100 → condição verdadeira → desconto de R$ 15 → total R$ 135,00.",
        },
      ],
    },
  },
};

export function getIntroLesson(exSlug: string): IntroLessonConfig | null {
  return INTRO_LESSONS[exSlug] ?? null;
}
