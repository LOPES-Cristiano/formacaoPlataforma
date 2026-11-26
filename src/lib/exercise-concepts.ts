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
    term: "Os 8 Tipos Primitivos (byte..double, char, boolean)",
    category: "Sintaxe",
    tracks: ["java"],
    keywords: [/\b(byte|short|int|long|float|double|char|boolean|variáve|primitiv)/i],
    exerciseNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    shortMeaning: "As 8 caixas de tamanho fixo na memória Stack da linguagem Java.",
    meaning:
      "O Java possui 8 tipos primitivos: inteiros (`byte` 8b, `short` 16b, `int` 32b, `long` 64b com `L`), decimais (`float` 32b com `f`, `double` 64b), caractere único (`char` `'A'`) e lógico (`boolean` `true`/`false`).",
    purpose:
      "Garantir eficiência máxima na memória Stack e segurança estática em tempo de compilação.",
    howTo:
      "Declare `tipo nome = valor;`. Use `L` para `long` acima de 2,1 bilhões, `f` para `float` e aspas simples para `char`.",
    syntax: `byte ddd = 11;
long idGlobal = 9_500_000_000L;
double preco = 49.90;
char conceito = 'A';
boolean ativo = true;`,
    tip: "`String` começa com **S maiúsculo** porque é uma Classe na Heap. Os 8 primitivos são sempre minúsculos e nunca aceitam `null`.",
  },
  {
    id: "java-wrappers-cache",
    term: "Wrappers, Autoboxing & Integer Cache (-128..127)",
    category: "Conceito",
    tracks: ["java"],
    keywords: [/wrapper|integer|autoboxing|unboxing|cache|nullpointer|bigdecimal/i],
    exerciseNumbers: [14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 65],
    shortMeaning: "Objetos que encapsulam primitivos na Heap, aceitam null e exigem .equals().",
    meaning:
      "`Byte`, `Short`, `Integer`, `Long`, `Float`, `Double`, `Character` e `Boolean` transformam valores em objetos na Heap. O Java reutiliza instâncias de `Integer` entre `-128` e `127` (*Integer Cache*), fazendo `100 == 100` dar `true`, mas `128 == 128` dar `false`!",
    purpose:
      "Representar ausência de valor (`null` em bancos/DTOs), usar métodos utilitários e participar de coleções genéricas (`List<Integer>`).",
    howTo:
      "Compare Wrappers SEMPRE com `.equals()` (e `BigDecimal` com `.compareTo(...) == 0`), e valide `!= null` antes de fazer unboxing para primitivo.",
    syntax: `Integer a = 128, b = 128;
boolean igual = a.equals(b); // true (a == b daria false!)

Integer desconto = null;
int valor = (desconto != null) ? desconto : 0; // evita NPE!`,
    tip: "Fazer `int x = wrapperNulo;` dispara `NullPointerException` porque o compilador insere `.intValue()` por baixo dos panos!",
  },
  {
    id: "java-println",
    term: "System.out.println() & printf()",
    category: "Método",
    tracks: ["java", "spring-boot"],
    keywords: [/println|printf|console|imprim|exib/i],
    exerciseNumbers: [1, 2, 3, 4],
    shortMeaning: "Imprime valores no console com ou sem máscara de formatação.",
    meaning:
      "`System.out.println(...)` imprime e pula linha; `printf(Locale.US, \"%.2f%n\", valor)` formata casas decimais com precisão visual.",
    purpose:
      "Exibir resultados legíveis, formatar relatórios e validar a saída do seu programa.",
    howTo:
      "Use parênteses ao somar números junto de texto (`\"Total: \" + (a + b)`) ou máscaras `%s`, `%d`, `%.2f%n` no `printf`.",
    syntax: `System.out.println("Soma: " + (10 + 5));
System.out.printf(Locale.US, "Preço: %.2f%n", 19.5);`,
    tip: "Sem parênteses, `\"Soma: \" + 10 + 5` concatena como texto e imprime `\"Soma: 105\"`!",
  },
  {
    id: "java-casting",
    term: "Casting, Divisão Inteira & Overflow",
    category: "Sintaxe",
    tracks: ["java"],
    keywords: [/cast|convers|parseint|parsedouble|overflow|divisão inteira/i],
    exerciseNumbers: [8, 10, 11, 13],
    shortMeaning: "Converte tipos explicitamente e previne truncamentos ou estouro de bits.",
    meaning:
      "`(int) 19.99` trunca para `19` sem arredondar; `5 / 2` divide inteiros resultando em `2`; e `Integer.MAX_VALUE + 1` estoura para negativo se não promover antes para `long`.",
    purpose:
      "Controlar conversões numéricas sem perder casas decimais ou corromper valores grandes.",
    howTo:
      "Use `(double) a / b` para divisão real, `(long) a + b` ou `Math.addExact` contra overflow, e `Integer.parseInt` para `String`.",
    syntax: `double divisaoReal = (double) 5 / 2; // 2.5
int truncado = (int) 19.99;          // 19
long semEstouro = (long) Integer.MAX_VALUE + 1L;`,
    tip: "`(double) (5 / 2)` converte tarde demais e continua dando `2.0` — converta o operando antes de dividir!",
  },
  {
    id: "java-string-methods",
    term: "Strings Imutáveis & String Pool (.equals)",
    category: "Método",
    tracks: ["java"],
    keywords: [/string|texto|touppercase|tolowercase|equals|cpf|replace|pool/i],
    exerciseNumbers: [12, 21, 79, 87],
    shortMeaning: "Objetos de texto imutáveis comparados sempre com .equals().",
    meaning:
      "Strings em Java não mudam no lugar: `.trim()`, `.toUpperCase()` e `.replace()` criam uma nova `String`. Literais iguais compartilham o *String Pool*, mas objetos criados em runtime têm endereços distintos.",
    purpose:
      "Normalizar entradas, limpar máscaras e comparar palavras sem falsos negativos nem `NullPointerException`.",
    howTo:
      "Compare usando `\"ADMIN\".equals(perfil)` (constante primeiro protege contra `perfil == null`).",
    syntax: `String limpo = "  Java 25  ".trim().toUpperCase();
boolean ehAdmin = "ADMIN".equals(limpo);`,
    tip: "Em loops grandes montando texto, troque `+` por `StringBuilder` para não alocar milhares de Strings na Heap.",
  },
  {
    id: "java-array",
    term: "Arrays & Matrizes (int[], int[][], Arrays.toString)",
    category: "Estrutura",
    tracks: ["java"],
    keywords: [/\barray\b|int\[\]|vetor|matriz/i],
    exerciseNumbers: [61, 62, 63, 64],
    shortMeaning: "Estruturas contíguas de tamanho fixo indexadas de 0 até length - 1.",
    meaning:
      "Arrays armazenam elementos do mesmo tipo em tamanho fixo. Imprimir `arr` direto exibe a referência `[I@...`; use `Arrays.toString(arr)`.",
    purpose:
      "Armazenar sequências e grades 2D de tamanho conhecido com mínimo custo de memória.",
    howTo:
      "Percorra com `for (int i = 0; i < arr.length; i++)` ou `for (int n : arr)`.",
    syntax: `int[] notas = {7, 8, 10};
System.out.println(Arrays.toString(notas));`,
    tip: "Usar `i <= notas.length` tenta ler um índice inexistente e lança `ArrayIndexOutOfBoundsException`.",
  },
  {
    id: "java-arraylist",
    term: "Coleções: ArrayList, HashSet & HashMap",
    category: "Estrutura",
    tracks: ["java", "spring-boot"],
    keywords: [/arraylist|lista|list<|hashset|hashmap|map<|set<|deque/i],
    exerciseNumbers: [65, 66, 67, 68, 69, 70, 71, 72, 73, 74],
    shortMeaning: "Listas dinâmicas, conjuntos únicos e dicionários chave-valor usando Generics.",
    meaning:
      "`ArrayList<T>` guarda sequência ordenada, `HashSet<T>` impede duplicatas e `HashMap<K, V>` indexa valores por chave em `O(1)`. Como Generics só aceitam objetos, usamos Wrappers (`List<Integer>`).",
    purpose:
      "Gerenciar cadastros dinâmicos, eliminar duplicidades e agrupar ou buscar entidades instantaneamente.",
    howTo:
      "Para listas mutáveis use `new ArrayList<>()`; para remover filtrando use `lista.removeIf(...)`; para contagens em `Map` use `getOrDefault`.",
    syntax: `List<Integer> nums = new ArrayList<>(List.of(1, 2, 3));
nums.removeIf(n -> n % 2 == 0);
Map<String, Integer> freq = new HashMap<>();
freq.put("Java", freq.getOrDefault("Java", 0) + 1);`,
    tip: "`List.of(...)` é imutável (`.add()` lança `UnsupportedOperationException`), e remover direto num `for-each` lança `ConcurrentModificationException`!",
  },
  {
    id: "java-metodos",
    term: "Métodos, Parâmetros, Retorno & Sobrecarga",
    category: "Estrutura",
    tracks: ["java"],
    keywords: [/métod|metodo|void|return|parâmetro|parametro|sobrecarga|overloading/i],
    exerciseNumbers: [35, 36],
    shortMeaning: "Blocos nomeados e reutilizáveis que organizam responsabilidades.",
    meaning:
      "Um método define tipo de retorno (`void` ou tipo do dado), nome e parâmetros tipados. A sobrecarga permite o mesmo nome com listas de parâmetros diferentes.",
    purpose:
      "Eliminar duplicação de código e decompor problemas complexos em unidades testáveis.",
    howTo:
      "Declare métodos utilitários como `static` para chamá-los direto do `main`, ou sem `static` quando pertencerem a uma instância.",
    syntax: `static int somar(int a, int b) {
    return a + b;
}
static double somar(double a, double b) {
    return a + b;
}`,
    tip: "Em Java, cada parâmetro exige seu próprio tipo: `(int a, int b)` compila; `(int a, b)` não compila.",
  },
  {
    id: "java-poo-objetos",
    term: "Classes & Os 4 Pilares de POO (Abstração, Encapsulamento, Herança, Polimorfismo)",
    category: "Conceito",
    tracks: ["java", "spring-boot"],
    keywords: [/classe|objeto|\bnew\b|abstra|encapsul|heranç|heranc|polimorf|interface|extends|override|construtor/i],
    exerciseNumbers: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
    shortMeaning: "Modelagem orientada a objetos completa protegendo estado e desacoplando contratos.",
    meaning:
      "**Abstração** foca no essencial; **Encapsulamento** esconde atributos (`private`) e valida invariantes; **Herança** (`extends`/`super`) especializa tipos; **Polimorfismo** (`@Override`/`interface`) executa comportamentos distintos sob o mesmo contrato.",
    purpose:
      "Construir domínios ricos, extensíveis e fáceis de manter sem espalhar `if/else` por todo o sistema.",
    howTo:
      "Crie construtores validados usando `this`, proteja campos com `private`, sobrescreva `equals/hashCode/toString` quando necessário e programe para interfaces.",
    syntax: `interface Frete { double calcular(double pesoKg); }
class FreteExpresso implements Frete {
    @Override public double calcular(double pesoKg) { return 25.0 + pesoKg * 4.0; }
}`,
    tip: "Duas variáveis de objeto atribuídas (`Produto p2 = p1;`) apontam para o **mesmo endereço na Heap** — alterar `p2` altera `p1`!",
  },

  // ========================
  // JAVASCRIPT
  // ========================
  {
    id: "js-variaveis",
    term: "const, let & Os 7 Primitivos",
    category: "Sintaxe",
    tracks: ["js", "web", "devops", "seguranca"],
    keywords: [/\b(const|let|bigint|symbol|undefined|primitiv|variáve)/i],
    exerciseNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 12],
    shortMeaning: "Declaração segura de bloco e os 7 tipos primitivos imutáveis do JS.",
    meaning:
      "Use `const` por padrão e `let` quando precisar reatribuir. Os 7 primitivos são `number`, `bigint` (`10n`), `string`, `boolean`, `undefined`, `null` e `symbol`.",
    purpose:
      "Evitar vazamento de escopo do antigo `var` e manipular valores primitivos sem conversões acidentais.",
    howTo:
      "Declare `const taxa = 0.1;` e converta textos explicitamente com `Number(str)` antes de somar.",
    syntax: `const id = 9007199254740993n;
const cupom = null;
let tentativas = 0;`,
    tip: "Em `const obj = {}`, a referência da variável é constante, mas suas propriedades internas ainda podem mudar (a menos que use `Object.freeze`).",
  },
  {
    id: "js-coercao-pegadinhas",
    term: "Coerção, Wrappers JS, === & Truthy/Falsy",
    category: "Conceito",
    tracks: ["js", "react-nextjs"],
    keywords: [/coerç|coerc|typeof|wrapper|truthy|falsy|nan|===|nullish|\?\?/i],
    exerciseNumbers: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 27, 28, 29],
    shortMeaning: "Como o motor JS converte tipos nos bastidores e como evitar armadilhas.",
    meaning:
      "`\"10\" + 5` concatena (`\"105\"`), `typeof null` retorna `\"object\"`, `new Boolean(false)` cria um objeto *truthy*, `NaN !== NaN` e `0 || 10` descarta o zero!",
    purpose:
      "Escrever validações previsíveis usando `===`, `Number.isNaN()`, `??` (Nullish Coalescing) e `?.` (Optional Chaining).",
    howTo:
      "Use `Number(x)` / `Boolean(x)` sem `new`, compare com `===` e use `valor ?? padrao` para preservar `0` e `\"\"`.",
    syntax: `const total = Number("10") + 5; // 15
const frete = pedido.frete ?? 19.9; // mantém 0 se frete grátis!
const invalido = Number.isNaN(total);`,
    tip: "Arrays vazios `[]` e objetos vazios `{}` são **truthy** em JavaScript — cheque `lista.length === 0`!",
  },
  {
    id: "js-console-log",
    term: "console.log() & Template Literals",
    category: "Método",
    tracks: ["js", "devops", "seguranca"],
    keywords: [/console\.log|imprim|exib|saída|saida|template/i],
    exerciseNumbers: [1, 5],
    shortMeaning: "Exibe valores e interpola expressões com crases.",
    meaning:
      "`console.log(...)` escreve no `stdout` do Node.js; template literals (`` `Olá, ${nome}` ``) interpolam expressões limpas.",
    purpose:
      "Inspecionar estados, formatar relatórios e validar saídas.",
    howTo:
      "Envolva o texto em crases `` `...` `` e use `${...}` para injetar variáveis ou cálculos.",
    syntax: `const preco = 29.9;
console.log(\`Total: R$ \${preco.toFixed(2)}\`);`,
    tip: "Aspas simples `'...'` ou duplas `\"...\"` não interpolam `${...}` — apenas crases!",
  },
  {
    id: "js-objetos",
    term: "Classes, #Privados & Os 4 Pilares de POO em JS",
    category: "Estrutura",
    tracks: ["js"],
    keywords: [/objeto|propriedade|class|constructor|#saldo|extends|polimorf|encapsul|this/i],
    exerciseNumbers: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48],
    shortMeaning: "Objetos literais e classes ES2022+ com encapsulamento privado real (#).",
    meaning:
      "Além de objetos literais `{ chave: valor }`, o JavaScript moderno possui `class`, `constructor`, campos privados nativos (`#saldo`), `get`/`set`, `static`, `extends`/`super` e polimorfismo.",
    purpose:
      "Modelar entidades ricas com estado protegido e contratos polimórficos em aplicações Node.js.",
    howTo:
      "Declare `#campo` no topo da `class` para privacidade real e use `extends` + `super()` para herança.",
    syntax: `class Conta {
  #saldo = 0;
  depositar(valor) {
    if (valor > 0) this.#saldo += valor;
  }
  get saldo() { return this.#saldo; }
}`,
    tip: "Arrow functions não possuem `this` próprio — para métodos dentro de objetos literais, use `metodo() { ... }`!",
  },
  {
    id: "js-arrays-metodos",
    term: "Arrays Imutáveis, Set & Map",
    category: "Estrutura",
    tracks: ["js", "web", "react-nextjs", "devops", "seguranca"],
    keywords: [/\barray\b|lista|push|filter|map|find|reduce|slice|splice|sort|set|groupBy/i],
    exerciseNumbers: [59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72],
    shortMeaning: "Transformação declarativa de listas, conjuntos únicos e dicionários rápidos.",
    meaning:
      "Prefira `.map()`, `.filter()`, `.reduce()`, `.slice()` e `[...arr].sort((a, b) => a - b)` para não mutar dados por acidente, além de `Set` e `Map`.",
    purpose:
      "Processar coleções com clareza e sem efeitos colaterais em estado compartilhado.",
    howTo:
      "Encadeie `.filter(...).map(...)` e lembre de passar `(a, b) => a - b` ao ordenar números.",
    syntax: `const ordenados = [...nums].sort((a, b) => a - b);
const unicos = [...new Set(itens)];`,
    tip: "`[10, 2, 1].sort()` sem comparador converte tudo para texto e retorna `[1, 10, 2]`!",
  },
  {
    id: "js-funcoes",
    term: "Funções, Arrow Functions & Closures",
    category: "Estrutura",
    tracks: ["js", "web", "react-nextjs", "devops", "seguranca"],
    keywords: [/função|funcao|function|return|parâmetro|parametro|arrow|closure/i],
    exerciseNumbers: [33, 34, 35, 36],
    shortMeaning: "Unidades reutilizáveis de lógica e funções que lembram seu escopo léxico.",
    meaning:
      "Funções recebem parâmetros (incluindo valores padrão e `...rest`), retornam resultados com `return` e podem formar *Closures* que preservam variáveis privadas.",
    purpose:
      "Modularizar regras, criar callbacks limpos e encapsular estado sem variáveis globais.",
    howTo:
      "Use `function nome() {}` ou `const fn = (a, b) => a + b;`.",
    syntax: `function criarContador() {
  let n = 0;
  return () => ++n;
}`,
    tip: "Arrow function com chaves `(x) => { x * 2 }` sem `return` devolve `undefined`!",
  },
  {
    id: "react-ui-declarativa",
    term: "React & Next.js: UI Declarativa, Hooks & Server/Client",
    category: "DOM / Web",
    tracks: ["react-nextjs"],
    keywords: [/declarativ|props|state|usestate|useeffect|context|server|client|key|optimistic|url/i],
    exerciseNumbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 17, 18, 19, 20],
    shortMeaning: "Interface como função pura do estado imutável e fronteira cliente/servidor.",
    meaning:
      "No React, `UI = f(state)`: atualizamos estados sem mutação (`[...prev, item]`, `prev => prev + 1`), limpamos efeitos no `useEffect` e no Next.js separamos Server Components (seguros e zero bundle) de Client Components (`\"use client\"`).",
    purpose:
      "Construir interfaces previsíveis, rápidas e livres de bugs de sincronização de DOM.",
    howTo:
      "Use keys estáveis (`item.id`), ternário em vez de `0 && <Item/>` e sincronize filtros importantes na URL.",
    syntax: `setItens((prev) => [...prev, novoItem]);
// Renderização condicional segura:
const selo = total > 0 ? \`(\${total})\` : "";`,
    tip: "Mutar o mesmo array (`itens.push(x); setItens(itens)`) mantém a mesma referência e o React não re-renderiza!",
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
    exerciseNumbers: [7, 8, 9, 10],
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
    term: "Condicionais (if / else if / else) & Curto-Circuito",
    category: "Estrutura",
    tracks: ["java", "js", "web"],
    keywords: [/\bif\b|else|condicion|maioridade|par ou ímpar|positivo|negativo|aprovado|faixa|valida|compar|curto-circuito/i],
    exerciseNumbers: [23, 24, 25, 26, 27, 28, 29, 30, 31],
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
    exerciseNumbers: [31, 32, 33],
    shortMeaning: "Escolhe um caminho entre vários valores fixos de forma limpa.",
    meaning:
      "O `switch (valor)` compara uma variável contra vários valores exatos (`case`). Quando nenhum bate, executa o bloco `default`.",
    purpose:
      "Substitui vários `else if` repetitivos ao tratar menus, planos ou símbolos de operação (`+`, `-`, `*`, `/`).",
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
    term: "Laços de Repetição (for / while / break / continue)",
    category: "Estrutura",
    tracks: ["java", "js"],
    keywords: [/\bfor\b|\bwhile\b|laço|laco|repeti|contagem|tabuada|fatorial|acumulad|múltiplos|multiplos|rodada/i],
    exerciseNumbers: [49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60],
    shortMeaning: "Repete um bloco de código automaticamente várias vezes.",
    meaning:
      "O `for (inicio; condicao; passo)` é ideal quando você sabe quantas vezes repetir. O `while (condicao)` repete enquanto a condição for verdadeira.",
    purpose:
      "Automatizar contagens, gerar séries financeiras, somar listas e simular turnos de objetos.",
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
    term: "Processos, Portas (0.0.0.0) & Variáveis de Ambiente (.env)",
    category: "DevOps",
    tracks: ["devops"],
    keywords: [/\.env|variáveis de ambiente|twelve-factor|fail-fast|config|exit code|stdout|stderr|0\.0\.0\.0/i],
    exerciseNumbers: [1, 2, 3, 4, 5, 7, 8],
    shortMeaning: "Contratos de processo no Linux, binding de rede e configuração Twelve-Factor.",
    meaning:
      "Processos sinalizam sucesso com `exit code 0` e falha com `!= 0`, separam logs em `stdout`/`stderr`, escutam em `0.0.0.0` dentro de containers e validam variáveis obrigatórias (*fail-fast*) no boot.",
    purpose:
      "Garantir que pipelines CI/CD detectem falhas imediatamente e containers respondam tráfego externo sem segredos hardcoded.",
    howTo:
      "Use `0.0.0.0` em containers, valide chaves críticas de `process.env` na subida e nunca aponte `dev` para banco de `production`.",
    syntax: `const host = env.HOST || "0.0.0.0";
const faltando = obrigatorias.filter((k) => !env[k]?.trim());
if (faltando.length > 0) console.log("FALTANDO ->", faltando.join(", "));`,
    tip: "Subir um servidor em `127.0.0.1` dentro do container Docker impede que o host ou o load balancer consigam acessá-lo!",
  },
  {
    id: "devops-logs-observabilidade",
    term: "Logs Estruturados & Healthcheck",
    category: "DevOps",
    tracks: ["devops"],
    keywords: [/log|json|health|métrica|metrica|observab|status|latency|latência|erro/i],
    exerciseNumbers: [9, 10, 17, 18, 26, 27, 28, 35],
    shortMeaning: "Registra eventos legíveis por máquina e expõe a saúde do serviço.",
    meaning:
      "Logs estruturados (JSON com `timestamp`, `level`, `service`, `message`) permitem buscar e gerar alertas automaticamente. Um **Healthcheck** (`/health` vs `/ready`) informa ao orquestrador se a instância está viva e pronta.",
    purpose:
      "Detectar incidentes rapidamente, medir taxas de erro/latência (SLOs) e reiniciar containers travados automaticamente.",
    howTo:
      "Valide dependências críticas (banco, cache) no `/ready` e retorne status `healthy`/`unhealthy` de forma objetiva.",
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
    exerciseNumbers: [6, 11, 12, 13, 14, 15, 16, 19, 20, 21, 22],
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
    term: "Tríade CIA, PII (LGPD) & Secret Scanning",
    category: "Segurança",
    tracks: ["seguranca"],
    keywords: [/cia|confidencialidade|secret|chave|vazad|sk_live|akia|token|credencia|env|mascar|lgpd|pii|cpf/i],
    exerciseNumbers: [1, 5, 6, 7, 8, 9, 10],
    shortMeaning: "Classifica riscos de segurança, oculta dados pessoais e caça credenciais vazadas.",
    meaning:
      "A **Tríade CIA** guia toda defesa (Confidencialidade, Integridade, Disponibilidade). **Secret Scanning** barra chaves (`sk_live_`, `AKIA`) e **Mascaramento de PII** protege CPFs/e-mails conforme a LGPD.",
    purpose:
      "Evitar invasões por credenciais expostas, enumeração de contas e vazamentos de dados sensíveis.",
    howTo:
      "Use mensagens genéricas no login (`\"Credenciais inválidas\"`), oculte stack traces do cliente e mascare PII nos logs.",
    syntax: `grep -rnE "(sk_live_|AKIA|ghp_)" src/
// Mascarar CPF mantendo últimos 2 dígitos:
const masked = cpf.replace(/^\\d{3}\\.\\d{3}\\.\\d{3}/, "***.***.***");`,
    tip: "Se uma chave vazar em um commit público, apagar no próximo commit **não basta** — é obrigatório revogar/rotacionar a chave!",
  },
  {
    id: "sec-owasp-sanitizacao",
    term: "Allowlist vs Blocklist & Defesa OWASP (XSS, SQLi, SSRF)",
    category: "Segurança",
    tracks: ["seguranca"],
    keywords: [/allowlist|blocklist|owasp|xss|sql|injection|sanitiz|escape|payload|traversal|ssrf|csrf|cors|header/i],
    exerciseNumbers: [2, 11, 12, 13, 14, 15, 22, 23, 27, 28, 29, 33, 34],
    shortMeaning: "Valide pelo que é permitido (Allowlist), escape saídas e parametrize queries.",
    meaning:
      "Blocklists ingênuas (`str.replace(\"<script>\", \"\")`) são burladas com `<scr<script>ipt>`. Defesas reais usam **Allowlist**, escape HTML contextual e *Prepared Statements*.",
    purpose:
      "Impedir injeção de comandos, roubo de sessão e acesso à rede interna do servidor.",
    howTo:
      "Valide formato estrito com regex allowlist, use `$1`/`?` no SQL e bloqueie IPs privados contra SSRF.",
    syntax: `function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}`,
    tip: "Preferir **allowlist** (o que é explicitamente permitido) é muito mais seguro do que tentar adivinhar ataques em uma blocklist.",
  },
  {
    id: "sec-cripto-jwt-auth",
    term: "Encoding vs Hash vs Cripto, JWT & Auth (401 vs 403)",
    category: "Segurança",
    tracks: ["seguranca", "spring-boot"],
    keywords: [/encoding|hash|sha|hmac|jwt|senha|password|scrypt|cripto|auth|rbac|401|403|idor|permiss|rate limit/i],
    exerciseNumbers: [3, 4, 16, 17, 18, 19, 20, 21, 31, 32],
    shortMeaning: "Diferencia Base64 de Hash/Criptografia e protege autenticação e autorização.",
    meaning:
      "**Encoding** (Base64) é público; **Hash** (`scrypt`/SHA-256) é unidirecional; **Criptografia** (AES) usa chave reversível. `401` indica falta de autenticação e `403` falta de permissão (RBAC/anti-IDOR).",
    purpose:
      "Armazenar senhas com segurança, assinar webhooks/tokens e impedir acesso horizontal indevido (IDOR).",
    howTo:
      "Rejeite `alg: none` em JWT, compare hashes com `timingSafeEqual` e cheque sempre se o recurso pertence ao usuário autenticado.",
    syntax: `// Verificar expiração de payload JWT (exp em segundos)
const agora = Math.floor(Date.now() / 1000);
const expirado = payload.exp < agora;`,
    tip: "O payload de um JWT é apenas Base64URL — qualquer pessoa pode decodificá-lo! Nunca guarde senhas ou segredos nele.",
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
