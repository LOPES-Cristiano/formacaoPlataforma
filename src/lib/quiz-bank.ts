export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export function buildContextualQuiz(
  trackSlug: string,
  title: string,
  readme: string,
  exerciseNumber: number
): QuizQuestion {
  const haystack = `${title} ${readme}`.toLowerCase();

  if (trackSlug === "java") {
    if (haystack.includes("wrapper") || haystack.includes("integer") || haystack.includes("unboxing") || haystack.includes("cache")) {
      return {
        question: "Em Java, por que devemos comparar objetos `Integer` usando `.equals()` em vez de `==`?",
        options: [
          "Porque fora do cache (-128 a 127), `==` compara endereços distintos na Heap e retorna `false`",
          "Porque `==` não compila com objetos `Integer`",
          "Porque `.equals()` converte o número em texto HTML",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("bigdecimal") || haystack.includes("0.1 + 0.2")) {
      return {
        question: "Qual é a forma recomendada de instanciar `BigDecimal` sem carregar imprecisão binária de ponto flutuante?",
        options: [
          "new BigDecimal(\"0.10\") ou BigDecimal.valueOf(0.10)",
          "new BigDecimal(0.10) passando double direto no construtor",
          "Usar float em vez de BigDecimal",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("polimorf") || haystack.includes("interface") || haystack.includes("encapsul") || haystack.includes("abstra")) {
      return {
        question: "Qual pilar de POO protege os atributos com `private` e exige validação antes de alterar o estado do objeto?",
        options: ["Encapsulamento", "Unboxing", "Concatenação"],
        correctIndex: 0,
      };
    }
    if (haystack.includes("primitivo") || haystack.includes("variáv") || haystack.includes("string")) {
      return {
        question: "Em Java, qual combinação representa corretamente tipos para texto, inteiro e decimal?",
        options: [
          "String, int e double",
          "text, number e float64",
          "varChar, integer e decimal",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("if") || haystack.includes("condicion") || haystack.includes("switch")) {
      return {
        question: "Qual operador lógico em Java exige que AMBAS as condições sejam verdadeiras?",
        options: ["|| (OU lógico)", "&& (E lógico)", "== (Comparação simples)"],
        correctIndex: 1,
      };
    }
    if (haystack.includes("for") || haystack.includes("while") || haystack.includes("laço") || haystack.includes("repeti")) {
      return {
        question: "Quando sabemos exatamente quantas vezes repetir um bloco em Java, qual estrutura é mais indicada?",
        options: [
          "Bloco try/catch",
          "Laço for tradicional ou enhanced for",
          "Declaração switch sem break",
        ],
        correctIndex: 1,
      };
    }
    if (haystack.includes("array") || haystack.includes("lista") || haystack.includes("list") || haystack.includes("vetor")) {
      return {
        question: "Qual é o índice do primeiro elemento em um array ou ArrayList em Java?",
        options: ["Índice 1", "Índice 0", "Índice -1"],
        correctIndex: 1,
      };
    }
    if (haystack.includes("classe") || haystack.includes("objeto") || haystack.includes("construtor") || haystack.includes("encapsul") || haystack.includes("herança")) {
      return {
        question: "Na Orientação a Objetos em Java, qual é o papel do construtor de uma classe?",
        options: [
          "Inicializar o estado de uma nova instância (objeto) da classe",
          "Apagar objetos da memória manualmente",
          "Converter código Java em HTML",
        ],
        correctIndex: 0,
      };
    }
    const javaPool: QuizQuestion[] = [
      {
        question: `No exercício "${title}", qual método inicia a execução de um programa Java padrão?`,
        options: [
          "public static void start()",
          "public static void main(String[] args)",
          "function init()",
        ],
        correctIndex: 1,
      },
      {
        question: "Qual instrução imprime um texto no console em Java pulando para a próxima linha?",
        options: ["console.log()", "System.out.println()", "print.line()"],
        correctIndex: 1,
      },
    ];
    return javaPool[exerciseNumber % javaPool.length];
  }

  if (trackSlug === "js") {
    if (haystack.includes("coerç") || haystack.includes("wrapper") || haystack.includes("truthy") || haystack.includes("nan") || haystack.includes("nullish")) {
      return {
        question: "Qual operador em JavaScript aplica um valor padrão APENAS quando o lado esquerdo é `null` ou `undefined` (preservando `0` e `\"\"`)?",
        options: [
          "?? (Nullish Coalescing)",
          "|| (OU lógico tradicional)",
          "== (Igualdade solta)",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("class") || haystack.includes("#") || haystack.includes("herança") || haystack.includes("polimorf")) {
      return {
        question: "Em classes modernas do JavaScript (ES2022+), qual sintaxe cria um atributo realmente privado em tempo de execução?",
        options: [
          "Prefixar o campo com `#` (ex.: `#saldo = 0;`)",
          "Escrever a palavra-chave `hidden` antes do campo",
          "Colocar o campo em letras maiúsculas",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("let") || haystack.includes("const") || haystack.includes("variáv")) {
      return {
        question: "Em JavaScript moderno, quando devemos preferir `const` em vez de `let`?",
        options: [
          "Sempre que a referência da variável não precisar ser reatribuída",
          "Apenas para números negativos",
          "Nunca, pois `var` é obrigatório no Node.js",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("array") || haystack.includes("map") || haystack.includes("filter") || haystack.includes("reduce")) {
      return {
        question: "Qual método de Array em JavaScript cria um NOVO array apenas com os itens que passam em um teste?",
        options: ["array.forEach()", "array.filter()", "array.pop()"],
        correctIndex: 1,
      };
    }
    if (haystack.includes("funç") || haystack.includes("arrow") || haystack.includes("return")) {
      return {
        question: "O que acontece quando uma função JavaScript termina sem executar `return`?",
        options: [
          "Retorna `undefined` por padrão",
          "Lança um erro de sintaxe",
          "Retorna automaticamente o número 0",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("objeto") || haystack.includes("propriedade") || haystack.includes("json")) {
      return {
        question: "Como acessamos o valor da propriedade `nome` de um objeto `aluno` em JavaScript?",
        options: [
          "aluno->nome",
          "aluno.nome ou aluno['nome']",
          "aluno::nome",
        ],
        correctIndex: 1,
      };
    }
    const jsPool: QuizQuestion[] = [
      {
        question: "Qual operador em JavaScript compara valor E tipo sem fazer coerção implícita?",
        options: ["= (atribuição)", "== (igualdade solta)", "=== (igualdade estrita)"],
        correctIndex: 2,
      },
      {
        question: "Qual comando exibe mensagens e valores na saída padrão do Node.js?",
        options: ["System.out.println()", "console.log()", "echo()"],
        correctIndex: 1,
      },
    ];
    return jsPool[exerciseNumber % jsPool.length];
  }

  if (trackSlug === "html-css") {
    if (haystack.includes("flex")) {
      return {
        question: "No CSS Flexbox, qual propriedade alinha os itens ao longo do eixo principal?",
        options: ["justify-content", "z-index", "font-weight"],
        correctIndex: 0,
      };
    }
    if (haystack.includes("grid")) {
      return {
        question: "No CSS Grid, qual propriedade define as colunas do container?",
        options: ["flex-direction", "grid-template-columns", "column-rule"],
        correctIndex: 1,
      };
    }
    if (haystack.includes("box") || haystack.includes("margin") || haystack.includes("padding")) {
      return {
        question: "No Box Model do CSS, qual propriedade controla o espaço INTERNO entre o conteúdo e a borda?",
        options: ["margin", "padding", "outline"],
        correctIndex: 1,
      };
    }
    return {
      question: "Qual é a vantagem de utilizar tags semânticas do HTML5 (`<header>`, `<main>`, `<section>`)?",
      options: [
        "Melhoram acessibilidade para leitores de tela, SEO e clareza estrutural do código",
        "Deixam o arquivo HTML criptografado",
        "Substituem completamente o uso de CSS",
      ],
      correctIndex: 0,
    };
  }

  if (trackSlug === "linux-terminal") {
    if (haystack.includes("chmod") || haystack.includes("permiss")) {
      return {
        question: "No Linux, qual permissão octal garante leitura e escrita APENAS para o dono (ideal para chaves SSH)?",
        options: ["chmod 777", "chmod 600", "chmod 666"],
        correctIndex: 1,
      };
    }
    if (haystack.includes("grep") || haystack.includes("pipe") || haystack.includes("awk") || haystack.includes("sed")) {
      return {
        question: "Qual é a função do operador pipe (`|`) no terminal Linux/Bash?",
        options: [
          "Enviar a saída padrão (stdout) de um comando como entrada padrão (stdin) do próximo",
          "Executar dois comandos apenas se o primeiro falhar",
          "Apagar o arquivo de entrada após a leitura",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("exit") || haystack.includes("$?") || haystack.includes("&&")) {
      return {
        question: "Em Bash, qual código de saída (`$?`) indica que um comando terminou com SUCESSO?",
        options: ["1", "0", "200"],
        correctIndex: 1,
      };
    }
    const linuxPool: QuizQuestion[] = [
      {
        question: "Qual comando exibe o diretório atual (caminho completo) no terminal Linux?",
        options: ["pwd", "ls -a", "cat"],
        correctIndex: 0,
      },
      {
        question: "Qual é a diferença entre `>` e `>>` no redirecionamento em Bash?",
        options: [
          "`>` sobrescreve o arquivo e `>>` adiciona conteúdo ao final sem apagar o anterior",
          "`>` cria diretórios e `>>` apaga arquivos",
          "Não há diferença, ambos fazem exatamente a mesma coisa",
        ],
        correctIndex: 0,
      },
    ];
    return linuxPool[exerciseNumber % linuxPool.length];
  }

  if (trackSlug === "devops") {
    if (haystack.includes("dockerfile") || haystack.includes("multi-stage") || haystack.includes("cache")) {
      return {
        question: "Por que copiamos `package.json` e rodamos `npm ci` ANTES de copiar todo o código-fonte em um `Dockerfile`?",
        options: [
          "Para aproveitar o cache de camadas do Docker e evitar reinstalar dependências a cada edição no código",
          "Porque o Docker não permite copiar arquivos `.js` antes de `.json`",
          "Para rodar o container sempre como root",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("health") || haystack.includes("ready") || haystack.includes("deploy")) {
      return {
        question: "Qual é a diferença entre `/health` (liveness) e `/ready` (readiness) em produção?",
        options: [
          "`/health` verifica se o processo está vivo; `/ready` verifica se a aplicação e suas dependências (ex: banco) estão prontas para receber tráfego",
          "`/health` reinicia o banco de dados automaticamente",
          "Ambos retornam sempre HTML para o navegador",
        ],
        correctIndex: 0,
      };
    }
    const devopsPool: QuizQuestion[] = [
      {
        question: "Segundo o Twelve-Factor App, onde devem ficar credenciais e configurações que variam por ambiente?",
        options: [
          "Hardcoded dentro do código-fonte no Git",
          "Em variáveis de ambiente (`.env` fora do Git / Secrets Manager)",
          "Em comentários no arquivo README.md",
        ],
        correctIndex: 1,
      },
      {
        question: "Por que logs estruturados (JSON) são preferidos em produção em vez de texto livre?",
        options: [
          "Facilitam busca, filtragem, alertas e correlação automática por ferramentas de observabilidade",
          "Ocupam zero bytes em disco",
          "Impedem qualquer erro de acontecer na aplicação",
        ],
        correctIndex: 0,
      },
    ];
    return devopsPool[exerciseNumber % devopsPool.length];
  }

  if (trackSlug === "seguranca") {
    if (haystack.includes("sql") || haystack.includes("xss") || haystack.includes("traversal") || haystack.includes("ssrf")) {
      return {
        question: "Qual é a defesa mais eficaz contra SQL Injection em aplicações modernas?",
        options: [
          "Queries parametrizadas (prepared statements) separando comando SQL de dados do usuário",
          "Apenas esconder a tabela no frontend com CSS",
          "Concatenar strings usando template literals",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("hash") || haystack.includes("base64") || haystack.includes("jwt") || haystack.includes("hmac")) {
      return {
        question: "Por que Base64 NÃO deve ser usado para proteger senhas ou segredos?",
        options: [
          "Base64 é apenas codificação reversível sem chave secreta — qualquer pessoa decodifica instantaneamente",
          "Base64 só funciona com números inteiros",
          "Base64 corrompe strings UTF-8 de forma irreversível",
        ],
        correctIndex: 0,
      };
    }
    if (haystack.includes("idor") || haystack.includes("cors") || haystack.includes("header") || haystack.includes("rate")) {
      return {
        question: "O que caracteriza uma vulnerabilidade de IDOR (Broken Object Level Authorization)?",
        options: [
          "Permitir que um usuário acesse ou altere recursos de outro usuário apenas trocando o ID na requisição, sem checar permissão/dono",
          "Usar HTTPS com certificado válido",
          "Retornar status HTTP 404 quando um item não existe",
        ],
        correctIndex: 0,
      };
    }
    const secPool: QuizQuestion[] = [
      {
        question: "Ao retornar dados de um usuário em uma API REST, qual prática evita exposição indevida (Data Exposure)?",
        options: [
          "Filtrar explicitamente os campos permitidos via DTO (allowlist), omitindo `passwordHash`, tokens e campos internos",
          "Retornar o registro inteiro do banco e esconder campos no frontend",
          "Enviar a senha em Base64 no JSON",
        ],
        correctIndex: 0,
      },
      {
        question: "Na análise forense de logs (`access.log`), o que normalmente indica um ataque de força bruta (brute-force)?",
        options: [
          "Um mesmo IP disparando dezenas de respostas `401`/`403` em `/login` em curto intervalo",
          "Um único acesso `200 OK` na página inicial",
          "Um arquivo CSS carregado com status `304`",
        ],
        correctIndex: 0,
      },
    ];
    return secPool[exerciseNumber % secPool.length];
  }

  if (trackSlug === "spring-boot") {
    if (haystack.includes("dto") || haystack.includes("record") || haystack.includes("valid")) {
      return {
        question: "Por que APIs Spring Boot usam DTOs (`record`) na entrada e saída em vez de expor a `Entity` do banco diretamente?",
        options: [
          "Para evitar vazamento de campos sensíveis (como hash de senha) e ataques de Mass Assignment",
          "Porque classes Entity não podem ter atributos String",
          "Para desativar a validação HTTP",
        ],
        correctIndex: 0,
      };
    }
    return {
      question: "Por que um `@Service` Singleton no Spring Boot NÃO deve guardar dados de um usuário específico em atributos mutáveis da classe?",
      options: [
        "Porque a mesma instância é compartilhada entre requisições simultâneas, vazando estado de um cliente para outro",
        "Porque o Java apaga atributos privados após 1 segundo",
        "Porque Services só aceitam variáveis booleanas",
      ],
      correctIndex: 0,
    };
  }

  if (trackSlug === "react-nextjs") {
    if (haystack.includes("key") || haystack.includes("lista") || haystack.includes("push") || haystack.includes("imut")) {
      return {
        question: "Por que fazer `itens.push(novo); setItens(itens);` não atualiza a tela no React?",
        options: [
          "Porque a referência do array continua a mesma (`Object.is`), fazendo o React ignorar a re-renderização",
          "Porque arrays não são permitidos dentro de componentes",
          "Porque `.push()` apaga todos os elementos anteriores",
        ],
        correctIndex: 0,
      };
    }
    return {
      question: "No Next.js App Router, qual é uma vantagem direta dos Server Components (padrão sem `\"use client\"`)?",
      options: [
        "Executam apenas no servidor sem enviar JS extra ao bundle do cliente e sem expor secrets",
        "Permitem chamar `window.localStorage` diretamente no servidor",
        "Substituem o protocolo HTTP por Bluetooth",
      ],
      correctIndex: 0,
    };
  }

  // Web Completo (DOM, Eventos, LocalStorage, Fetch)
  if (haystack.includes("event") || haystack.includes("click") || haystack.includes("submit")) {
    return {
      question: "Qual método registra um ouvinte de evento (como `click` ou `submit`) em um elemento do DOM?",
      options: [
        "elemento.onEvent()",
        "elemento.addEventListener('click', callback)",
        "document.listenClick()",
      ],
      correctIndex: 1,
    };
  }
  if (haystack.includes("localstorage") || haystack.includes("storage")) {
    return {
      question: "Ao salvar um array ou objeto no `localStorage`, qual transformação é necessária?",
      options: [
        "Converter para string JSON com `JSON.stringify()` antes de salvar",
        "Converter para binário hexadecimal",
        "Nenhuma, o localStorage salva objetos nativamente sem converter",
      ],
      correctIndex: 0,
    };
  }
  return {
    question: "Qual método moderno do DOM seleciona o primeiro elemento que corresponde a um seletor CSS?",
    options: [
      "document.querySelector()",
      "window.findTag()",
      "document.selectFirstCss()",
    ],
    correctIndex: 0,
  };
}
