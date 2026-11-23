import type { TrackSlug } from "./track-meta";

export type ConceptCategory =
  | "Conceito"
  | "Sintaxe"
  | "Estrutura"
  | "Método"
  | "Comando"
  | "HTML / CSS"
  | "DOM / Web"
  | "DevOps"
  | "Segurança";

export interface ExerciseConcept {
  id: string;
  /** Nome curto exibido no chip clicável (ex: "if / else", "for", "grep -rnE") */
  term: string;
  /** Categoria para badge visual */
  category: ConceptCategory;
  /** Resumo de 1 linha para leitura rápida */
  shortMeaning: string;
  /** O que significa (explicação didática clara) */
  meaning: string;
  /** Para que serve na prática */
  purpose: string;
  /** Como fazer passo a passo */
  howTo: string;
  /** Exemplo de sintaxe anotado */
  syntax: string;
  /** Dica ou erro comum */
  tip: string;
}

interface ConceptDefinition extends ExerciseConcept {
  tracks: TrackSlug[];
  keywords: RegExp[];
  exerciseNumbers?: number[];
}

const CONCEPT_CATALOG: ConceptDefinition[] = [
  // ========================
  // JAVA
  // ========================
  {
    id: "java-variaveis-tipos",
    term: "Variáveis & Tipos (int, double, String, boolean)",
    category: "Sintaxe",
    tracks: ["java"],
    keywords: [/\b(int|double|boolean|string|variáve|primitiv)/i],
    exerciseNumbers: [1, 3, 5, 7, 8],
    shortMeaning: "Caixas com tipo fixo que guardam dados na memória.",
    meaning:
      "Em Java, toda variável tem um **tipo obrigatório** declarado antes do nome: `String` (texto entre aspas duplas), `int` (números inteiros), `double` (números com casa decimal usando ponto) e `boolean` (`true` ou `false`).",
    purpose:
      "Garantir segurança de tipos antes mesmo de rodar o programa, evitando somar texto com número por acidente.",
    howTo:
      "Escreva `Tipo nomeDaVariavel = valor;` terminando sempre com ponto e vírgula (`;`).",
    syntax: `String nome = "Ana";
int idade = 22;
double altura = 1.68; // use ponto, nunca vírgula
boolean ativo = true;`,
    tip: "`String` começa com **S maiúsculo** (é uma classe). Já `int`, `double` e `boolean` são primitivos e começam com letra minúscula.",
  },
  {
    id: "java-println",
    term: "System.out.println()",
    category: "Método",
    tracks: ["java"],
    keywords: [/println|printf|console|imprim|exib/i],
    exerciseNumbers: [1, 2, 3, 4],
    shortMeaning: "Imprime texto ou valores no console e pula uma linha.",
    meaning:
      "`System.out.println(...)` envia o conteúdo entre parênteses para a saída padrão (terminal) e adiciona uma quebra de linha ao final.",
    purpose:
      "Exibir resultados para o usuário, conferir o valor de variáveis e validar a saída do seu programa.",
    howTo:
      "Passe uma `String`, variável ou concatenação com `+` dentro dos parênteses. Para formatar casas decimais, use `System.out.printf(\"%.2f%n\", valor)`.",
    syntax: `String nome = "Lucas";
int pontos = 10;
System.out.println("Jogador: " + nome);
System.out.println("Total: " + (pontos + 5));`,
    tip: "Ao somar números dentro de um `println` com texto, coloque a conta entre parênteses: `\"Soma: \" + (a + b)` — sem parênteses, o Java concatena os dígitos como texto!",
  },
  {
    id: "java-casting",
    term: "Casting & Conversão ((int), parseInt)",
    category: "Sintaxe",
    tracks: ["java"],
    keywords: [/cast|convers|parseint|parsedouble|converter/i],
    exerciseNumbers: [5],
    shortMeaning: "Transforma um valor de um tipo para outro explicitamente.",
    meaning:
      "Casting é a conversão explícita de tipos, como transformar `double` em `int` usando `(int) valor`, ou converter `String` para número com `Integer.parseInt(texto)`.",
    purpose:
      "Fazer cálculos decimais a partir de inteiros (`(double) a / b`) ou ler números que chegaram como texto.",
    howTo:
      "Coloque o tipo desejado entre parênteses antes da variável numérica, ou use `Integer.parseInt` / `Double.parseDouble` para textos.",
    syntax: `double preco = 19.99;
int inteiro = (int) preco; // 19 (descarta decimais)
int qtd = Integer.parseInt("42");`,
    tip: "`(int) 9.9` **não arredonda** para 10 — ele trunca a parte decimal e vira `9`.",
  },
  {
    id: "java-string-methods",
    term: "Métodos de String (.length, .toUpperCase, .equals)",
    category: "Método",
    tracks: ["java"],
    keywords: [/string|texto|touppercase|tolowercase|equals|cpf|replace/i],
    exerciseNumbers: [6, 29, 46, 48],
    shortMeaning: "Operações prontas para ler, transformar e comparar textos.",
    meaning:
      "Strings em Java são objetos imutáveis com métodos úteis: `.length()` (tamanho), `.toUpperCase()` (maiúsculas), `.toLowerCase()` (minúsculas), `.replace()` (substituir) e `.equals()` (comparar conteúdo).",
    purpose:
      "Normalizar textos de entrada, limpar máscaras (como CPF) e comparar palavras corretamente.",
    howTo:
      "Chame o método após um ponto na variável `String`. Lembre-se de guardar o retorno se quiser usar o texto transformado.",
    syntax: `String nome = "Java";
int tam = nome.length(); // 4
String maiusc = nome.toUpperCase(); // "JAVA"
boolean igual = nome.equalsIgnoreCase("java"); // true`,
    tip: "Nunca compare `String` com `==` em Java! Use sempre `.equals(...)` ou `.equalsIgnoreCase(...)`.",
  },
  {
    id: "java-array",
    term: "Array Fixo (int[], .length)",
    category: "Estrutura",
    tracks: ["java"],
    keywords: [/\barray\b|int\[\]|vetor/i],
    exerciseNumbers: [25, 26, 27],
    shortMeaning: "Lista de tamanho fixo que guarda vários itens do mesmo tipo.",
    meaning:
      "Um array armazena múltiplos valores do mesmo tipo em posições numeradas (índices), começando sempre no índice `0`.",
    purpose:
      "Agrupar coleções de tamanho conhecido (como notas, preços ou números) para percorrer com um laço.",
    howTo:
      "Declare com `int[] nums = {10, 20, 30};`, acesse com `nums[0]` e descubra o tamanho com `nums.length` (sem parênteses).",
    syntax: `int[] notas = {7, 8, 10};
System.out.println(notas[0]); // 7
for (int n : notas) {
    System.out.println(n);
}`,
    tip: "O último índice válido é sempre `array.length - 1`. Usar `i <= array.length` causa `ArrayIndexOutOfBoundsException`.",
  },
  {
    id: "java-arraylist",
    term: "ArrayList (.add, .size, .remove)",
    category: "Estrutura",
    tracks: ["java"],
    keywords: [/arraylist|lista|list<|contains|\.add\(/i],
    exerciseNumbers: [28, 29, 30, 38, 39, 44, 45, 46, 47, 50],
    shortMeaning: "Lista dinâmica que cresce e encolhe conforme você adiciona ou remove itens.",
    meaning:
      "`ArrayList<T>` (de `java.util`) é uma coleção dinâmica onde você pode inserir (`.add`), consultar tamanho (`.size()`), verificar existência (`.contains`) e remover (`.remove`).",
    purpose:
      "Usada quando você não sabe de antemão quantos itens terá (cadastros, carrinhos, listas de objetos).",
    howTo:
      "Importe `java.util.ArrayList`, instancie `new ArrayList<Tipo>()` e manipule com os métodos `.add()`, `.size()`, `.get(i)` e `.remove()`.",
    syntax: `import java.util.ArrayList;

ArrayList<String> nomes = new ArrayList<>();
nomes.add("Ana");
nomes.add("Bruno");
System.out.println("Total: " + nomes.size());
nomes.remove("Bruno");`,
    tip: "Em `ArrayList`, o tamanho é `.size()` (com parênteses), diferente de array fixo que usa `.length`.",
  },
  {
    id: "java-metodos",
    term: "Métodos (static, parâmetros, return)",
    category: "Estrutura",
    tracks: ["java"],
    keywords: [/métod|metodo|void|return|parâmetro|parametro/i],
    exerciseNumbers: [31, 32, 33, 34, 35, 36],
    shortMeaning: "Blocos de código nomeados e reutilizáveis que recebem entradas e devolvem saídas.",
    meaning:
      "Um método encapsula uma tarefa. Ele declara o tipo de retorno (`void` se não devolve nada, ou `int`/`double`/`boolean` se usa `return`), o nome e os parâmetros entre parênteses.",
    purpose:
      "Evitar código duplicado, dar nomes claros às regras de negócio e facilitar testes e manutenção.",
    howTo:
      "Declare o método dentro da classe (fora do `main`). Para chamá-lo de dentro do `main`, use `static`.",
    syntax: `static int somar(int a, int b) {
    return a + b;
}

// Dentro do main:
int resultado = somar(4, 6);
System.out.println(resultado);`,
    tip: "Em Java, cada parâmetro precisa do seu próprio tipo: `(int a, int b)` — escrever `(int a, b)` não compila.",
  },
  {
    id: "java-poo-objetos",
    term: "Classes, Objetos & new",
    category: "Conceito",
    tracks: ["java"],
    keywords: [/classe|objeto|\bnew\b|pessoa|carro|getter|setter|composi/i],
    exerciseNumbers: [2, 37, 38, 39, 40, 41, 42, 43, 44, 49, 50],
    shortMeaning: "Moldes (classes) que criam instâncias (objetos) com atributos e comportamentos.",
    meaning:
      "Uma **classe** define os dados (atributos) e ações (métodos) de uma entidade (como `Pessoa` ou `Carro`). Com `new`, você cria um **objeto** real na memória.",
    purpose:
      "Modelar entidades do mundo real mantendo dados e regras de validação protegidos e organizados juntos.",
    howTo:
      "Instancie com `Pessoa p = new Pessoa(...);` e interaja usando ponto: `p.getNome()`, `p.setIdade(26)` ou `carro.ligar()`.",
    syntax: `Carro c = new Carro("Toyota", "Corolla");
c.ligar();
c.acelerar(40);
System.out.println(c.getModelo() + ": " + c.getVelocidade());`,
    tip: "Nunca compare objetos com `>` ou `==` diretamente — compare seus atributos (ex: `c1.getVelocidade() > c2.getVelocidade()`).",
  },

  // ========================
  // JAVASCRIPT
  // ========================
  {
    id: "js-variaveis",
    term: "const e let",
    category: "Sintaxe",
    tracks: ["js", "web", "devops", "seguranca"],
    keywords: [/\b(const|let|variáve|variave)/i],
    exerciseNumbers: [1, 3, 5, 7, 8],
    shortMeaning: "Formas modernas de declarar variáveis em JavaScript.",
    meaning:
      "`const` declara uma variável cujo valor não será reatribuído (padrão recomendado). `let` declara uma variável que pode mudar ao longo do código (como contadores e acumuladores).",
    purpose:
      "Deixar explícito quais dados são fixos e quais sofrem mutação, prevenindo bugs silenciosos.",
    howTo:
      "Comece sempre com `const nome = valor;`. Só troque para `let` se precisar fazer `variavel = novoValor` depois.",
    syntax: `const nome = "Maria";
const altura = 1.68;
let pontos = 0;
pontos += 10;`,
    tip: "Com objetos e arrays em `const`, você pode alterar propriedades/itens internos (`lista.push(1)`), só não pode reatribuir a variável inteira (`lista = []`).",
  },
  {
    id: "js-console-log",
    term: "console.log()",
    category: "Método",
    tracks: ["js", "devops", "seguranca"],
    keywords: [/console\.log|imprim|exib|saída|saida/i],
    exerciseNumbers: [1, 2, 3, 4],
    shortMeaning: "Exibe valores e mensagens no terminal/console.",
    meaning:
      "`console.log(...)` imprime textos, números, objetos ou expressões na saída do Node.js ou do navegador.",
    purpose:
      "Mostrar resultados, inspecionar variáveis durante o desenvolvimento e validar a saída dos exercícios.",
    howTo:
      "Passe um ou mais argumentos separados por vírgula ou use template string com crase `` `Olá, ${nome}` ``.",
    syntax: `const idade = 25;
console.log("Idade:", idade);
console.log(\`Daqui 5 anos: \${idade + 5}\`);`,
    tip: "Use crase (`` ` ``) para interpolar variáveis com `${...}` — aspas simples ou duplas não interpolam!",
  },
  {
    id: "js-objetos",
    term: "Objetos ({ chave: valor })",
    category: "Estrutura",
    tracks: ["js", "web", "devops", "seguranca"],
    keywords: [/objeto|propriedade|pessoa|carro|chave|json/i],
    exerciseNumbers: [2, 37, 38, 39, 40, 41, 42, 43, 44, 46, 47, 49, 50],
    shortMeaning: "Estrutura que agrupa dados relacionados em pares chave: valor.",
    meaning:
      "Um objeto literal `{ nome: \"Ana\", idade: 20 }` reúne várias informações sobre uma mesma entidade. Você lê ou altera propriedades usando ponto (`pessoa.nome`).",
    purpose:
      "Representar registros estruturados como usuários, produtos, configurações e respostas de APIs JSON.",
    howTo:
      "Abra chaves `{}`, separe cada par `chave: valor` com vírgula e acesse com `objeto.chave`.",
    syntax: `const carro = {
  marca: "Honda",
  modelo: "Civic",
  ligado: false,
};
carro.ligado = true;
console.log(carro.modelo, carro.ligado);`,
    tip: "Lembre-se da vírgula entre uma propriedade e outra. Para ler um campo dinamicamente via variável, use colchetes: `obj[chave]`.",
  },
  {
    id: "js-arrays-metodos",
    term: "Arrays & Métodos (push, filter, map, find, reduce)",
    category: "Estrutura",
    tracks: ["js", "web", "devops", "seguranca"],
    keywords: [/\barray\b|lista|push|filter|map|find|reduce|includes|splice/i],
    exerciseNumbers: [25, 26, 27, 28, 29, 30, 38, 39, 44, 45, 46, 47, 50],
    shortMeaning: "Listas ordenadas com métodos prontos para adicionar, filtrar, buscar e somar.",
    meaning:
      "Arrays (`[10, 20, 30]`) guardam coleções ordenadas. Métodos como `.push()` (adiciona), `.filter()` (filtra), `.find()` (busca 1 item), `.includes()` (verifica existência) e `.reduce()` (acumula) tornam o código limpo.",
    purpose:
      "Processar listas de dados sem precisar escrever loops manuais complexos para toda operação.",
    howTo:
      "Acesse itens por índice (`lista[0]`), veja o tamanho com `lista.length` e encadeie métodos passando arrow functions.",
    syntax: `const nums = [10, 25, 8, 40];
const maiores = nums.filter((n) => n >= 20); // [25, 40]
const soma = nums.reduce((acc, n) => acc + n, 0); // 83`,
    tip: "`.length` em JavaScript é propriedade (sem parênteses!). E `.filter()` sempre devolve um **novo array**.",
  },
  {
    id: "js-funcoes",
    term: "Funções (function / arrow => / return)",
    category: "Estrutura",
    tracks: ["js", "web", "devops", "seguranca"],
    keywords: [/função|funcao|function|return|parâmetro|parametro|arrow/i],
    exerciseNumbers: [31, 32, 33, 34, 35, 36],
    shortMeaning: "Blocos reutilizáveis de lógica com entrada (parâmetros) e saída (return).",
    meaning:
      "Funções recebem parâmetros entre parênteses, executam instruções e devolvem um resultado com `return`. Podem ser escritas com `function nome(a, b) {}` ou arrow function `(a, b) => a + b`.",
    purpose:
      "Organizar o código em pequenas peças testáveis que podem ser chamadas várias vezes com dados diferentes.",
    howTo:
      "Declare a função, use `return` para devolver o resultado e **chame-a** com `nome(arg1, arg2)`.",
    syntax: `function calcularArea(base, altura) {
  return base * altura;
}
console.log(calcularArea(5, 3)); // 15`,
    tip: "Declarar uma função sem chamá-la não executa nada! E sem `return`, a função devolve `undefined`.",
  },

  // ========================
  // CONCEITOS COMPARTILHADOS (JAVA + JS)
  // ========================
  {
    id: "logic-operadores-aritmeticos",
    term: "Operadores Aritméticos (+, -, *, /, %)",
    category: "Sintaxe",
    tracks: ["java", "js"],
    keywords: [/aritmét|soma|subtra|multiplica|divis|módulo|modulo|resto|média|media|fórmula|formula|desconto|porcentagem|celsius|fahrenheit/i],
    exerciseNumbers: [3, 4, 7, 8, 10, 14, 19, 24],
    shortMeaning: "Símbolos para fazer contas matemáticas e descobrir o resto da divisão.",
    meaning:
      "`+` (soma), `-` (subtração), `*` (multiplicação), `/` (divisão) e `%` (**módulo**: resto da divisão inteira). Parênteses `()` definem o que é calculado primeiro.",
    purpose:
      "Calcular médias, descontos, conversões de unidade e testar divisibilidade (ex: `n % 2 == 0` para par/ímpar).",
    howTo:
      "Use parênteses sempre que combinar soma/subtração com multiplicação/divisão, como `(n1 + n2 + n3) / 3`.",
    syntax: `// Precedência correta com parênteses:
media = (7.5 + 8.0 + 9.5) / 3;
// Módulo (%): resto da divisão
resto = 10 % 3; // 1
ehPar = (10 % 2) == 0; // true`,
    tip: "`%` **não é porcentagem** em programação — é sempre o resto da divisão! Para 10% de desconto, multiplique por `0.90`.",
  },
  {
    id: "logic-if-else",
    term: "Condicionais (if / else if / else)",
    category: "Estrutura",
    tracks: ["java", "js", "web"],
    keywords: [/\bif\b|else|condicion|maioridade|par ou ímpar|positivo|negativo|aprovado|faixa|valida|compar/i],
    exerciseNumbers: [9, 10, 11, 12, 13, 14, 41, 42],
    shortMeaning: "Permite ao programa tomar decisões diferentes conforme uma condição.",
    meaning:
      "O `if (condição)` executa um bloco de código apenas se a condição for verdadeira (`true`). O `else if` testa novas condições em sequência e o `else` cobre o caso restante.",
    purpose:
      "Implementar regras de negócio: descontos, aprovação de notas, validações e limites.",
    howTo:
      "Use operadores de comparação (`>=`, `<=`, `>`, `<`, `==`/`===`, `!=`/`!==`) e operadores lógicos (`&&` = E, `||` = OU, `!` = NÃO).",
    syntax: `if (nota >= 7) {
  // aprovado
} else if (nota >= 5) {
  // recuperação
} else {
  // reprovado
}`,
    tip: "Em faixas de valores, teste sempre do **maior para o menor** (ex: `>= 7` antes de `>= 5`) e cuidado para não usar `=` (atribuição) no lugar de `==`/`===`.",
  },
  {
    id: "logic-switch",
    term: "Estrutura switch / case",
    category: "Estrutura",
    tracks: ["java", "js"],
    keywords: [/switch|case|dia da semana|calculadora|menu/i],
    exerciseNumbers: [15, 16],
    shortMeaning: "Escolhe um caminho entre vários valores fixos de forma limpa.",
    meaning:
      "O `switch (valor)` compara uma variável contra vários valores exatos (`case`). Quando nenhum bate, executa o bloco `default`.",
    purpose:
      "Substituir vários `else if` repetitivos ao tratar menus, dias da semana ou símbolos de operação (`+`, `-`, `*`, `/`).",
    howTo:
      "Abra `switch (variavel) { ... }`, liste cada `case` e finalize cada caso com `break;` (ou use `case X ->` no Java moderno).",
    syntax: `switch (dia) {
  case 1:
    // Domingo
    break;
  case 2:
    // Segunda
    break;
  default:
    // Dia inválido
}`,
    tip: "Esquecer o `break;` no `switch` tradicional faz o código 'vazar' (fall-through) e executar os próximos `case` automaticamente!",
  },
  {
    id: "logic-for-while",
    term: "Laços de Repetição (for / while)",
    category: "Estrutura",
    tracks: ["java", "js"],
    keywords: [/\bfor\b|\bwhile\b|laço|laco|repeti|contagem|tabuada|fatorial|acumulad|múltiplos|multiplos|rodada/i],
    exerciseNumbers: [17, 18, 19, 20, 21, 22, 23, 24, 49],
    shortMeaning: "Repete um bloco de código automaticamente várias vezes.",
    meaning:
      "O `for (inicio; condicao; passo)` é ideal quando você sabe quantas vezes repetir. O `while (condicao)` repete enquanto a condição for verdadeira.",
    purpose:
      "Automatizar contagens, gerar tabuadas, somar listas e processar coleções sem copiar código.",
    howTo:
      "Defina o valor inicial (`i = 1`), a condição de parada (`i <= 10`) e como o contador avança (`i++` ou `i--`). Para somar valores, crie `soma = 0` **fora** do laço.",
    syntax: `// For crescente
for (let i = 1; i <= 5; i++) {
  // executa para i = 1, 2, 3, 4, 5
}

// Acumulador fora do laço:
let soma = 0;
for (let i = 1; i <= 10; i++) soma += i;`,
    tip: "No `while`, nunca esqueça de atualizar o contador (`i++`) dentro do bloco — senão você cria um **loop infinito**!",
  },

  // ========================
  // HTML5 & CSS3
  // ========================
  {
    id: "html-estrutura-semantica",
    term: "HTML Semântico (<header>, <main>, <section>)",
    category: "HTML / CSS",
    tracks: ["html-css", "web"],
    keywords: [/html5|estrutura|semântic|semantic|header|main|footer|h1|parágrafo|body|img|alt/i],
    exerciseNumbers: [1, 3, 15],
    shortMeaning: "Tags com significado claro para navegadores, SEO e acessibilidade.",
    meaning:
      "Em vez de usar `<div>` para tudo, o HTML5 oferece tags que descrevem o papel do conteúdo: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` e `<footer>`.",
    purpose:
      "Facilitar a leitura por leitores de tela, melhorar o ranqueamento no Google e deixar o código organizado.",
    howTo:
      "Coloque todo conteúdo visível dentro do `<body>`, use um único `<h1>` principal e sempre preencha `alt` em tags `<img>`.",
    syntax: `<header>
  <h1>Meu Portfólio</h1>
</header>
<main>
  <section>
    <p>Desenvolvedor em formação.</p>
  </section>
</main>`,
    tip: "Nunca coloque `<h1>` ou `<p>` dentro do `<head>` — o `<head>` é só para metadados e `<title>`.",
  },
  {
    id: "html-listas-links",
    term: "Listas (<ul>/<li>) & Links (<a href>)",
    category: "HTML / CSS",
    tracks: ["html-css"],
    keywords: [/lista|<ul>|<ol>|<li>|link|<a|href/i],
    exerciseNumbers: [2],
    shortMeaning: "Agrupa itens relacionados e conecta páginas ou sites externos.",
    meaning:
      "`<ul>` cria listas com marcadores e `<ol>` cria listas numeradas; cada item vai em `<li>`. A tag `<a>` cria links clicáveis usando o atributo `href`.",
    purpose:
      "Construir menus de navegação, listas de habilidades, índices e referências externas.",
    howTo:
      "Coloque `<li>` sempre como filho direto de `<ul>`/`<ol>`. Em links externos com `target=\"_blank\"`, adicione `rel=\"noopener\"`.",
    syntax: `<ul>
  <li><a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN</a></li>
  <li>HTML5 & CSS3</li>
</ul>`,
    tip: "Uma tag `<a>` sem o atributo `href` não funciona como link clicável nem recebe foco pelo teclado.",
  },
  {
    id: "css-box-model",
    term: "Box Model (padding, border, margin)",
    category: "HTML / CSS",
    tracks: ["html-css", "web"],
    keywords: [/box model|padding|margin|border|card|cartão|espaçamento|estilo|cor/i],
    exerciseNumbers: [4, 5, 15],
    shortMeaning: "Como todo elemento ocupa espaço: conteúdo, preenchimento interno, borda e margem externa.",
    meaning:
      "`padding` é o espaço **interno** (entre texto e borda), `border` é a linha da borda e `margin` é o espaço **externo** que afasta outros elementos.",
    purpose:
      "Dar respiro visual aos cards, botões e textos, evitando layouts apertados ou desalinhados.",
    howTo:
      "Aplique `box-sizing: border-box;` para que `padding` e `border` não somem largura extra ao elemento.",
    syntax: `.card {
  box-sizing: border-box;
  padding: 20px;        /* espaço interno */
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  margin: 16px 0;       /* espaço externo */
}`,
    tip: "Dica mental: **Padding = para dentro**, **Margin = margem para fora**.",
  },
  {
    id: "css-hover-transition",
    term: ":hover & transition",
    category: "HTML / CSS",
    tracks: ["html-css"],
    keywords: [/hover|transition|botão|botao|interativo/i],
    exerciseNumbers: [6, 15],
    shortMeaning: "Cria feedback visual suave quando o usuário passa o mouse sobre um elemento.",
    meaning:
      "`:hover` é uma pseudo-classe ativada quando o ponteiro está sobre o elemento. `transition` anima gradualmente a troca entre o estado normal e o `:hover`.",
    purpose:
      "Indicar interatividade em botões, links e cards com sensação profissional.",
    howTo:
      "Defina `transition` no seletor **base** (ex: `.btn`) e mude a cor ou `transform` em `.btn:hover`.",
    syntax: `.btn {
  background: #2563eb;
  color: #fff;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}
.btn:hover {
  background: #1d4ed8;
  transform: translateY(-2px);
}`,
    tip: "Colocar `transition` só dentro do `:hover` faz a animação de volta ficar brusca. Sempre coloque no estado normal!",
  },
  {
    id: "html-formularios",
    term: "Formulários (<form>, <label>, <input>)",
    category: "HTML / CSS",
    tracks: ["html-css", "web"],
    keywords: [/formulário|formulario|<form|<input|<label|submit|validação|validacao|senha/i],
    exerciseNumbers: [7],
    shortMeaning: "Elementos para coletar e validar dados digitados pelo usuário.",
    meaning:
      "`<form>` agrupa campos de entrada (`<input>`, `<textarea>`, `<select>`). O `<label for=\"id\">` conecta um rótulo legível ao campo com o mesmo `id`.",
    purpose:
      "Criar telas de login, cadastro, contato, busca e calculadoras acessíveis.",
    howTo:
      "Sempre associe `<label for=\"campo\">` com `<input id=\"campo\">` e use tipos específicos (`type=\"email\"`, `type=\"password\"`, `required`).",
    syntax: `<form>
  <label for="email">E-mail</label>
  <input id="email" type="email" required placeholder="voce@site.com" />
  <button type="submit">Enviar</button>
</form>`,
    tip: "Nunca substitua `<label>` apenas por `placeholder` — o placeholder some assim que a pessoa começa a digitar.",
  },
  {
    id: "css-flexbox",
    term: "Flexbox (display: flex, justify, align)",
    category: "HTML / CSS",
    tracks: ["html-css", "web"],
    keywords: [/flex|navbar|navegação|centraliz|alinhar/i],
    exerciseNumbers: [9, 10, 15],
    shortMeaning: "Sistema de layout em 1 dimensão (linha ou coluna) para alinhar e distribuir itens.",
    meaning:
      "`display: flex` no container pai controla como os filhos se organizam: `justify-content` alinha no eixo principal (horizontal por padrão) e `align-items` no eixo cruzado (vertical).",
    purpose:
      "Criar barras de navegação, centralizar cards na tela e alinhar ícones com textos facilmente.",
    howTo:
      "Coloque `display: flex` no **pai**, use `gap` para espaçamento entre filhos, `justify-content: space-between` para separar extremos ou `center` para centralizar.",
    syntax: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}`,
    tip: "Para centralizar verticalmente na tela inteira, o container pai precisa ter altura (ex: `min-height: 100vh`).",
  },
  {
    id: "css-grid-responsive",
    term: "CSS Grid & Media Queries (@media)",
    category: "HTML / CSS",
    tracks: ["html-css"],
    keywords: [/grid|galeria|responsiv|@media|media quer/i],
    exerciseNumbers: [11, 12],
    shortMeaning: "Grades bidimensionais (linhas + colunas) que se adaptam a qualquer tamanho de tela.",
    meaning:
      "`display: grid` cria colunas proporcionais com `fr` e `repeat(auto-fit, minmax(...))`. `@media (max-width: 640px)` aplica regras específicas para telas menores.",
    purpose:
      "Montar galerias de cards, dashboards e layouts que funcionam bem tanto no celular quanto no desktop.",
    howTo:
      "Defina `display: grid`, `grid-template-columns` e `gap` no container. Coloque as `@media` **depois** das regras padrão.",
    syntax: `.galeria {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}
@media (max-width: 640px) {
  .galeria { grid-template-columns: 1fr; }
}`,
    tip: "Evite larguras fixas (`width: 300px`) nos filhos do Grid — deixe o `1fr` controlar a largura responsivamente.",
  },
  {
    id: "css-variaveis-position",
    term: "Variáveis CSS (:root / var) & Position",
    category: "HTML / CSS",
    tracks: ["html-css", "web"],
    keywords: [/:root|var\(--|variáveis css|sticky|fixed|position|dark mode/i],
    exerciseNumbers: [13, 14],
    shortMeaning: "Tokens reutilizáveis de cor/espaço e posicionamento fixo ou grudado no scroll.",
    meaning:
      "Variáveis CSS (`--cor: #2563eb;` em `:root`) permitem trocar temas em um só lugar usando `var(--cor)`. `position: sticky; top: 0;` prende um cabeçalho ao rolar.",
    purpose:
      "Padronizar Design Systems, criar Dark Mode e manter barras de navegação ou botões sempre visíveis.",
    howTo:
      "Declare `--nome: valor;` dentro de `:root` e aplique com `var(--nome)`. Para `sticky`, informe sempre `top` ou `bottom`.",
    syntax: `:root { --brand: #2563eb; }
.topo {
  position: sticky;
  top: 0;
  background: var(--brand);
}`,
    tip: "`position: sticky` não funciona se você esquecer de definir `top: 0` (ou se um ancestral tiver `overflow: hidden`).",
  },

  // ========================
  // WEB COMPLETO (DOM & APIs)
  // ========================
  {
    id: "web-dom-selector",
    term: "DOM: querySelector & textContent",
    category: "DOM / Web",
    tracks: ["web"],
    keywords: [/queryselector|textcontent|dom|selecion|elemento|classlist/i],
    exerciseNumbers: [1, 2, 3, 4, 5, 6, 8, 9, 10],
    shortMeaning: "Ponte entre o JavaScript e os elementos HTML da página.",
    meaning:
      "`document.querySelector(\"#id\")` encontra um elemento HTML usando a mesma sintaxe de seletores do CSS. Com ele em mãos, você muda textos (`.textContent`), classes (`.classList`) ou atributos.",
    purpose:
      "Tornar páginas estáticas em interfaces vivas que respondem às ações do usuário.",
    howTo:
      "Use `#` para IDs, `.` para classes e o nome da tag para tags. Para vários elementos, use `querySelectorAll`.",
    syntax: `const titulo = document.querySelector("#titulo");
titulo.textContent = "Atualizado com JS!";
titulo.classList.toggle("destaque");`,
    tip: "No `classList.toggle(\"destaque\")` **não coloque ponto** antes do nome da classe — o ponto só vai no `querySelector`.",
  },
  {
    id: "web-eventos",
    term: "Eventos (addEventListener & preventDefault)",
    category: "DOM / Web",
    tracks: ["web"],
    keywords: [/addeventlistener|evento|click|input|submit|preventdefault|contador|aba|modal|accordion/i],
    exerciseNumbers: [2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13],
    shortMeaning: "Escuta interações do usuário (cliques, digitação, envio de formulário).",
    meaning:
      "`elemento.addEventListener(\"click\", callback)` registra uma função que roda sempre que o evento acontece. Em formulários (`submit`), `e.preventDefault()` impede o recarregamento da página.",
    purpose:
      "Reagir a cliques em botões, digitação em tempo real (`input`) e validações de formulário.",
    howTo:
      "Selecione o elemento, chame `.addEventListener(\"tipo\", (event) => { ... })` e atualize o estado/DOM dentro da função.",
    syntax: `form.addEventListener("submit", (event) => {
  event.preventDefault(); // evita recarregar a página
  console.log("Digitado:", campo.value);
});`,
    tip: "Para ler o texto digitado em um `<input>`, use sempre `campo.value` (e nunca `campo.textContent`).",
  },
  {
    id: "web-createelement",
    term: "createElement & appendChild / remove",
    category: "DOM / Web",
    tracks: ["web"],
    keywords: [/createelement|appendchild|to-do|tarefa|dinamic|toast|carrinho|crud/i],
    exerciseNumbers: [8, 9, 15, 18, 23, 24, 25],
    shortMeaning: "Cria e remove elementos HTML dinamicamente via JavaScript.",
    meaning:
      "`document.createElement(\"li\")` cria uma nova tag na memória; `pai.appendChild(filho)` a insere na tela; `elemento.remove()` a apaga do DOM.",
    purpose:
      "Renderizar listas de tarefas, carrinhos de compras, toasts e resultados de API com segurança (sem risco de XSS de `innerHTML`).",
    howTo:
      "1) Crie o elemento, 2) preencha `textContent` / classes / eventos, 3) anexe no container pai com `appendChild` ou `append`.",
    syntax: `const li = document.createElement("li");
li.textContent = "Estudar DOM";
lista.appendChild(li);`,
    tip: "Ao re-renderizar uma lista inteira a partir de um array, limpe o container (`lista.innerHTML = \"\"`) antes do loop para não duplicar itens.",
  },
  {
    id: "web-localstorage",
    term: "localStorage & JSON.stringify / parse",
    category: "DOM / Web",
    tracks: ["web"],
    keywords: [/localstorage|persist|json\.stringify|json\.parse|crud/i],
    exerciseNumbers: [14, 15, 25],
    shortMeaning: "Salva dados no navegador para que continuem lá mesmo após recarregar a página.",
    meaning:
      "`localStorage.setItem(chave, valor)` grava uma string; `getItem(chave)` lê de volta. Como só aceita strings, usamos `JSON.stringify()` ao salvar arrays/objetos e `JSON.parse()` ao ler.",
    purpose:
      "Guardar preferências de tema, listas de tarefas, rascunhos e carrinhos de compras no cliente.",
    howTo:
      "Carregue o estado inicial com `JSON.parse(localStorage.getItem(\"chave\") || \"[]\")` e salve a cada mudança.",
    syntax: `const tarefas = ["Estudar", "Praticar"];
localStorage.setItem("tarefas", JSON.stringify(tarefas));

const salvas = JSON.parse(localStorage.getItem("tarefas") || "[]");`,
    tip: "Salvar um array/objeto sem `JSON.stringify()` grava literalmente `\"[object Object]\"` e quebra ao ler de volta!",
  },
  {
    id: "web-fetch-async",
    term: "Fetch API & async / await",
    category: "DOM / Web",
    tracks: ["web"],
    keywords: [/fetch|async|await|api|viacep|cep|loading|try\/catch|remota/i],
    exerciseNumbers: [17, 18, 19],
    shortMeaning: "Busca dados de APIs externas pela internet sem travar a interface.",
    meaning:
      "`fetch(url)` faz uma requisição HTTP e retorna uma `Promise`. Dentro de uma função `async`, `await` espera a resposta chegar; depois `await res.json()` converte o corpo para objeto JS.",
    purpose:
      "Consultar CEPs, listar usuários de servidores, enviar formulários para backends e consumir APIs REST.",
    howTo:
      "Envolva em `try / catch / finally`, cheque `if (!res.ok) throw new Error(...)` e atualize estados de loading e erro.",
    syntax: `async function buscarDados(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const dados = await res.json();
    console.log(dados);
  } catch (erro) {
    console.error("Falha:", erro.message);
  }
}`,
    tip: "O `fetch` **não** cai no `catch` para erros HTTP 404 ou 500 — sempre verifique `if (!res.ok)`!",
  },
  {
    id: "web-timers",
    term: "setInterval / setTimeout",
    category: "DOM / Web",
    tracks: ["web"],
    keywords: [/setinterval|settimeout|cronômetro|cronometro|temporizador|toast|timer/i],
    exerciseNumbers: [16, 23],
    shortMeaning: "Agenda execução repetida (setInterval) ou única após um tempo (setTimeout).",
    meaning:
      "`setInterval(fn, 1000)` roda `fn` a cada 1000ms (1s) até você parar com `clearInterval(id)`. `setTimeout(fn, 3000)` roda `fn` uma única vez após 3 segundos.",
    purpose:
      "Criar cronômetros, relógios, polling de status e notificações toast que somem sozinhas.",
    howTo:
      "Guarde o ID retornado em `let timerId = null;` e verifique `if (timerId) return;` antes de iniciar outro intervalo.",
    syntax: `let id = setInterval(() => {
  segundos++;
  visor.textContent = segundos + "s";
}, 1000);
// Para pausar:
clearInterval(id);`,
    tip: "Sem checar `if (timerId) return;`, clicar duas vezes em Iniciar cria dois timers paralelos e o relógio corre em dobro!",
  },

  // ========================
  // LINUX & TERMINAL (BASH)
  // ========================
  {
    id: "linux-navegacao",
    term: "Navegação (pwd, ls, cd, whoami, echo)",
    category: "Comando",
    tracks: ["linux-terminal"],
    keywords: [/echo|pwd|whoami|\bls\b|\bcd\b|diretório|diretorio|pasta|naveg/i],
    exerciseNumbers: [1, 2, 3],
    shortMeaning: "Comandos essenciais para se localizar e circular pelas pastas do Linux.",
    meaning:
      "`pwd` mostra a pasta atual, `ls` lista arquivos (`-la` mostra ocultos e detalhes), `cd pasta` entra na pasta, `whoami` exibe seu usuário e `echo` imprime mensagens.",
    purpose:
      "Operar servidores, containers e projetos diretamente pelo terminal com velocidade.",
    howTo:
      "Digite um comando por linha. Use `cd ..` para subir um nível e `ls -la` para ver permissões e arquivos ocultos (`.` no início).",
    syntax: `pwd
whoami
ls -la
cd projetos`,
    tip: "No Linux, nomes de arquivos e comandos diferenciam maiúsculas de minúsculas (`Logs` ≠ `logs`).",
  },
  {
    id: "linux-arquivos",
    term: "Manipulação de Arquivos (mkdir, touch, cp, mv, rm, cat)",
    category: "Comando",
    tracks: ["linux-terminal"],
    keywords: [/mkdir|touch|\bcp\b|\bmv\b|\brm\b|\bcat\b|head|tail|arquivo|copiar|mover|criar/i],
    exerciseNumbers: [4, 5, 6, 7],
    shortMeaning: "Cria, lê, copia, move/renomeia e remove arquivos e pastas.",
    meaning:
      "`mkdir -p` cria diretórios (inclusive pais), `touch` cria arquivo vazio, `cat`/`head`/`tail` leem conteúdo, `cp` copia, `mv` move ou renomeia e `rm -rf` remove.",
    purpose:
      "Automatizar organização de arquivos, backups rápidos e inspeção de logs/configs em servidores.",
    howTo:
      "Informe origem e destino em `cp origem destino` e `mv origem destino`. Use `head -n 5` ou `tail -n 5` para ver início/fim de arquivos.",
    syntax: `mkdir -p app/logs
touch app/logs/server.log
cp app/logs/server.log app/logs/backup.log
cat app/logs/server.log`,
    tip: "Cuidado com `rm -rf`: no terminal Linux não existe Lixeira — o arquivo é apagado imediatamente.",
  },
  {
    id: "linux-pipes-redirecionamento",
    term: "Pipes (|) & Redirecionamento (>, >>)",
    category: "Comando",
    tracks: ["linux-terminal", "seguranca", "devops"],
    keywords: [/pipe|\||redirecion|sort|uniq|\bwc\b|cut/i],
    exerciseNumbers: [8, 9, 10, 11, 12],
    shortMeaning: "Conecta a saída de um comando na entrada do próximo ou grava em arquivo.",
    meaning:
      "O pipe `|` envia o resultado do comando à esquerda para o comando à direita (ex: `cat log | grep ERROR | wc -l`). `>` sobrescreve um arquivo e `>>` acrescenta ao final.",
    purpose:
      "Combinar ferramentas simples (`grep`, `sort`, `uniq`, `wc`, `cut`) para criar pipelines poderosos de análise de dados e logs.",
    howTo:
      "Encadeie comandos da esquerda para a direita pensando como uma linha de montagem de texto.",
    syntax: `grep "ERROR" app.log | sort | uniq -c
echo "nova linha" >> notas.txt`,
    tip: "`uniq` só remove duplicatas **adjacentes** — por isso quase sempre usamos `sort | uniq` juntos!",
  },
  {
    id: "linux-grep-sed-awk",
    term: "Busca & Texto (grep, sed, awk, find)",
    category: "Comando",
    tracks: ["linux-terminal", "seguranca", "devops"],
    keywords: [/grep|sed|awk|find|regex|padrão|padrao|filtrar|buscar/i],
    exerciseNumbers: [9, 10, 13, 14, 15],
    shortMeaning: "Ferramentas de busca por padrões, substituição e extração de colunas.",
    meaning:
      "`grep` filtra linhas que batem com um padrão (`-i` ignora caixa, `-r` recursivo, `-n` nº linha, `-E` regex). `sed` substitui texto (`s/de/para/g`) e `awk` extrai colunas (`$1`, `$2`).",
    purpose:
      "Investigar logs de produção, caçar credenciais vazadas e processar arquivos CSV/texto em segundos.",
    howTo:
      "Use aspas em padrões regex: `grep -rnE \"(ERROR|WARN)\" logs/` ou `awk '{print $1, $3}' arquivo.txt`.",
    syntax: `grep -rnE "ERROR|FATAL" logs/
sed 's/http:/https:/g' urls.txt
awk -F',' '{print $1}' dados.csv`,
    tip: "No `sed`, sem o `g` no final (`s/a/b/g`), ele substitui apenas a **primeira** ocorrência de cada linha.",
  },
  {
    id: "linux-permissoes-script",
    term: "Permissões (chmod) & Shell Scripting",
    category: "Comando",
    tracks: ["linux-terminal", "seguranca"],
    keywords: [/chmod|permiss|script|variável|variavel|shebang|for .* in|if \[/i],
    exerciseNumbers: [16, 17, 18, 19, 20],
    shortMeaning: "Controla quem pode ler/escrever/executar e automatiza rotinas com Bash.",
    meaning:
      "`chmod` altera permissões (ex: `chmod 600` = só dono lê/escreve; `chmod +x` = executável). Em scripts `.sh`, variáveis são `NOME=\"valor\"` (sem espaços ao redor do `=`) e lidas com `$NOME`.",
    purpose:
      "Proteger chaves SSH/arquivos `.env` e criar scripts de automação, deploy e backup.",
    howTo:
      "Lembre dos pesos octais: `4` (r/leitura) + `2` (w/escrita) + `1` (x/execução). Ex: `755` = dono `rwx`, grupo/outros `r-x`.",
    syntax: `chmod 600 .env
chmod +x deploy.sh

AMBIENTE="prod"
echo "Deploy em $AMBIENTE"`,
    tip: "Em Bash, **nunca** coloque espaços ao redor do `=` ao definir variáveis: `X=10` funciona, `X = 10` dá erro!",
  },

  // ========================
  // DEVOPS & INFRAESTRUTURA
  // ========================
  {
    id: "devops-env-12factor",
    term: "Variáveis de Ambiente (.env) & Fail-Fast",
    category: "DevOps",
    tracks: ["devops"],
    keywords: [/\.env|variáveis de ambiente|twelve-factor|fail-fast|config/i],
    exerciseNumbers: [1, 2],
    shortMeaning: "Separa configuração do código e valida tudo antes de subir a aplicação.",
    meaning:
      "Pelo princípio *Twelve-Factor App*, segredos e URLs que mudam entre dev/staging/prod ficam em variáveis de ambiente (`process.env`), nunca fixos no código. *Fail-fast* significa falhar imediatamente no boot se faltar algo obrigatório.",
    purpose:
      "Evitar que a aplicação suba quebrada em produção e só dê erro horas depois quando um cliente acessar uma rota.",
    howTo:
      "Liste as chaves obrigatórias e filtre as que estão ausentes ou vazias (`!env[k] || String(env[k]).trim() === ''`).",
    syntax: `const faltando = obrigatorias.filter(
  (chave) => !env[chave] || String(env[chave]).trim() === ""
);
if (faltando.length > 0) console.log("FALTANDO ->", faltando.join(", "));`,
    tip: "Nunca commite arquivos `.env` reais no Git — commite apenas `.env.example` com valores fictícios.",
  },
  {
    id: "devops-logs-observabilidade",
    term: "Logs Estruturados & Healthcheck",
    category: "DevOps",
    tracks: ["devops"],
    keywords: [/log|json|health|métrica|metrica|observab|status|latency|latência|erro/i],
    exerciseNumbers: [3, 4, 5, 11, 12],
    shortMeaning: "Registra eventos legíveis por máquina e expõe a saúde do serviço.",
    meaning:
      "Logs estruturados (JSON com `timestamp`, `level`, `service`, `message`) permitem buscar e gerar alertas automaticamente. Um **Healthcheck** (`/health`) informa ao load balancer se a instância está pronta para receber tráfego.",
    purpose:
      "Detectar incidentes rapidamente, medir taxas de erro/latência (SLOs) e reiniciar containers travados automaticamente.",
    howTo:
      "Valide dependências críticas (banco, cache) e retorne status `healthy`/`degraded`/`unhealthy` de forma objetiva.",
    syntax: `const log = {
  level: "ERROR",
  service: "api-pagamentos",
  status: 500,
  message: "Timeout no gateway",
};
console.log(JSON.stringify(log));`,
    tip: "Nunca registre senhas, tokens ou CPFs completos nos logs de produção!",
  },
  {
    id: "devops-docker-cicd",
    term: "Docker, Compose & Pipelines CI/CD",
    category: "DevOps",
    tracks: ["devops"],
    keywords: [/docker|container|compose|ci\/cd|pipeline|deploy|rollback|canary|blue-green|porta|yaml/i],
    exerciseNumbers: [6, 7, 8, 9, 10, 13, 14, 15],
    shortMeaning: "Empacota a aplicação de forma reproduzível e automatiza testes e entregas.",
    meaning:
      "**Dockerfile** define a receita da imagem (prefira imagens slim/alpine, multi-stage e usuário não-root). **CI/CD** automatiza lint → build → testes → deploy seguro (com rollback se falhar).",
    purpose:
      "Acabar com o 'na minha máquina funciona' e entregar código em produção com confiança e frequência.",
    howTo:
      "Sempre fixe versões de imagens base (evite `:latest`), valide etapas em ordem e interrompa o pipeline se um gate crítico falhar.",
    syntax: `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
USER node
CMD ["node", "server.js"]`,
    tip: "Copiar `package*.json` e rodar `npm ci` **antes** de `COPY . .` aproveita o cache de camadas do Docker!",
  },

  // ========================
  // SEGURANÇA & APPSEC
  // ========================
  {
    id: "sec-secret-scanning",
    term: "Secret Scanning & Proteção de Credenciais",
    category: "Segurança",
    tracks: ["seguranca"],
    keywords: [/secret|chave|vazad|sk_live|akia|token|credencia|env|mascar|lgpd|pii|cpf/i],
    exerciseNumbers: [1, 2, 3, 4],
    shortMeaning: "Detecta segredos vazados no código e mascara dados sensíveis (LGPD).",
    meaning:
      "**Secret Scanning** procura padrões de chaves de API (`sk_live_`, `AKIA`, `ghp_`) antes do push. **Mascaramento de PII** oculta dados pessoais (CPF, e-mail, cartão) em logs e respostas.",
    purpose:
      "Evitar invasões por credenciais expostas no Git e cumprir normas de privacidade (LGPD).",
    howTo:
      "Use `grep -rnE` com regex para varrer repositórios, ou `.replace(...)` em JS para mascarar dígitos sensíveis mantendo apenas o mínimo visível.",
    syntax: `grep -rnE "(sk_live_|AKIA|ghp_)" src/
// Mascarar CPF mantendo últimos 2 dígitos:
const masked = cpf.replace(/^\\d{3}\\.\\d{3}\\.\\d{3}/, "***.***.***");`,
    tip: "Se uma chave vazar em um commit público, apagar no próximo commit **não basta** — é obrigatório revogar/rotacionar a chave!",
  },
  {
    id: "sec-owasp-sanitizacao",
    term: "OWASP: Defesa contra XSS, SQLi & Path Traversal",
    category: "Segurança",
    tracks: ["seguranca"],
    keywords: [/owasp|xss|sql|injection|sanitiz|escape|payload|traversal|ssrf|csrf|cors|header/i],
    exerciseNumbers: [5, 6, 7, 8, 9, 10, 11, 12],
    shortMeaning: "Nunca confie em dados vindos do usuário: valide, escape e restrinja.",
    meaning:
      "**XSS** injeta scripts maliciosos no HTML; **SQL Injection** manipula queries concatenadas; **Path Traversal** (`../`) tenta ler arquivos fora da pasta permitida.",
    purpose:
      "Impedir roubo de sessão, vazamento de banco de dados e leitura não autorizada de arquivos do servidor.",
    howTo:
      "Escape caracteres HTML (`<`, `>`, `&`, `\"`, `'`), use queries parametrizadas (`?` / `$1`) e valide caminhos resolvidos contra o diretório base.",
    syntax: `function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}`,
    tip: "Preferir **allowlist** (o que é explicitamente permitido) é muito mais seguro do que tentar bloquear tudo em uma blocklist.",
  },
  {
    id: "sec-cripto-jwt-auth",
    term: "Hash, HMAC, JWT & Controle de Acesso (RBAC)",
    category: "Segurança",
    tracks: ["seguranca"],
    keywords: [/hash|sha|hmac|jwt|senha|password|bcrypt|cripto|auth|rbac|permiss|rate limit|brute|forense|hardening/i],
    exerciseNumbers: [13, 14, 15, 16, 17, 18, 19, 20],
    shortMeaning: "Protege senhas, valida integridade de tokens e restringe quem pode fazer o quê.",
    meaning:
      "Senhas nunca são salvas em texto puro — usam **hash lento com salt**. **JWT** carrega claims assinadas (`header.payload.signature`). **RBAC** valida o papel (`admin`, `user`) em cada ação no backend.",
    purpose:
      "Garantir autenticidade, integridade e princípio do menor privilégio em APIs e sistemas web.",
    howTo:
      "Verifique assinatura e expiração (`exp`) de tokens antes de confiar no payload, e aplique rate limiting em endpoints de login.",
    syntax: `// Verificar expiração de payload JWT (exp em segundos)
const agora = Math.floor(Date.now() / 1000);
const expirado = payload.exp < agora;`,
    tip: "O payload de um JWT é apenas Base64 — qualquer pessoa pode lê-lo! Nunca coloque senhas ou segredos dentro de um JWT.",
  },
];

/**
 * Seleciona de 2 a 4 conceitos relevantes para ensinar ANTES do exercício,
 * combinando correspondência por trilha, número do exercício e palavras-chave.
 */
export function getConceptsForExercise(
  trackSlug: TrackSlug,
  exerciseNumber: number,
  title: string,
  readme: string,
  guideText?: string
): ExerciseConcept[] {
  const corpus = `${title}\n${readme}\n${guideText ?? ""}`;

  const scored = CONCEPT_CATALOG.filter((c) => c.tracks.includes(trackSlug))
    .map((c) => {
      let score = 0;
      if (c.exerciseNumbers?.includes(exerciseNumber)) {
        score += 10;
      }
      for (const rx of c.keywords) {
        if (rx.test(corpus)) {
          score += 4;
        }
      }
      return { concept: c, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const selected = scored.slice(0, 4).map(({ concept }) => ({
    id: concept.id,
    term: concept.term,
    category: concept.category,
    shortMeaning: concept.shortMeaning,
    meaning: concept.meaning,
    purpose: concept.purpose,
    howTo: concept.howTo,
    syntax: concept.syntax,
    tip: concept.tip,
  }));

  // Garante pelo menos 1 conceito da trilha mesmo se nenhuma regex casou
  if (selected.length === 0) {
    const fallback = CONCEPT_CATALOG.find((c) => c.tracks.includes(trackSlug));
    if (fallback) {
      return [
        {
          id: fallback.id,
          term: fallback.term,
          category: fallback.category,
          shortMeaning: fallback.shortMeaning,
          meaning: fallback.meaning,
          purpose: fallback.purpose,
          howTo: fallback.howTo,
          syntax: fallback.syntax,
          tip: fallback.tip,
        },
      ];
    }
  }

  return selected;
}
