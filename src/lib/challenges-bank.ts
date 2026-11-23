export type ChallengeCategory = "fixacao" | "complete" | "erro";
export type ChallengeDifficulty = "facil" | "medio" | "dificil" | "especialista";
export type ChallengeTrack =
  | "java"
  | "js"
  | "html-css"
  | "web"
  | "linux-terminal"
  | "devops"
  | "seguranca";

export interface ChallengeItem {
  id: string;
  category: ChallengeCategory;
  difficulty: ChallengeDifficulty;
  track: ChallengeTrack;
  title: string;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xp: number;
}

export const CHALLENGES_BANK: ChallengeItem[] = [
  // ── FIXAÇÃO (Quiz Teórico-Prático) ──────────────────────────────────────────
  {
    id: "fix-java-1",
    category: "fixacao",
    difficulty: "facil",
    track: "java",
    title: "Tipos Primitivos vs String",
    prompt: "Em Java, qual alternativa contém apenas tipos primitivos?",
    options: [
      "int, double, boolean, char",
      "String, int, double, boolean",
      "Integer, Double, Boolean, String",
    ],
    correctIndex: 0,
    explanation: "`String` e `Integer` são classes (tipos de referência). `int`, `double`, `boolean` e `char` são primitivos.",
    xp: 10,
  },
  {
    id: "fix-java-2",
    category: "fixacao",
    difficulty: "facil",
    track: "java",
    title: "Records no Java 25",
    prompt: "Qual é a principal característica de um `record` em Java?",
    options: [
      "É uma classe mutável que exige getters escritos manualmente",
      "É uma classe imutável concisa que gera construtor, métodos de acesso, equals, hashCode e toString",
      "Só pode ser usada para conectar com bancos de dados SQL",
    ],
    correctIndex: 1,
    explanation: "`record` reduz boilerplate gerando automaticamente construtor canônico, métodos de acesso e `equals`/`hashCode`/`toString`.",
    xp: 10,
  },
  {
    id: "fix-java-3",
    category: "fixacao",
    difficulty: "facil",
    track: "java",
    title: "Comparação de Strings",
    prompt: "Qual é a forma correta de comparar o conteúdo de duas `String` em Java?",
    options: ["str1 == str2", "str1.equals(str2)", "str1 === str2"],
    correctIndex: 1,
    explanation: "Em Java, `==` compara referências de memória. Para comparar o texto, use `.equals()`.",
    xp: 10,
  },
  {
    id: "fix-java-4",
    category: "fixacao",
    difficulty: "facil",
    track: "java",
    title: "Palavra-chave final em variáveis",
    prompt: "O que significa declarar uma variável local como `final int LIMITE = 100;` em Java?",
    options: [
      "A variável será apagada automaticamente ao fim da linha",
      "A variável não pode ser reatribuída após receber seu valor inicial",
      "O valor só pode ser lido dentro de métodos `static`",
    ],
    correctIndex: 1,
    explanation: "`final` em variáveis impede reatribuição. Para tipos primitivos, o valor fica constante; para objetos, a referência não pode apontar para outro objeto.",
    xp: 10,
  },
  {
    id: "fix-java-5",
    category: "fixacao",
    difficulty: "facil",
    track: "java",
    title: "Tamanho de Array vs ArrayList",
    prompt: "Como obtemos a quantidade de elementos de um array `int[] a` e de um `ArrayList<Integer> b`, respectivamente?",
    options: [
      "`a.size()` e `b.length`",
      "`a.length()` e `b.count()`",
      "`a.length` e `b.size()`",
    ],
    correctIndex: 2,
    explanation: "Arrays possuem o atributo `length` (sem parênteses); coleções como `ArrayList` usam o método `size()`; já `String` usa o método `length()`.",
    xp: 10,
  },
  {
    id: "fix-java-6",
    category: "fixacao",
    difficulty: "facil",
    track: "java",
    title: "Switch Expression moderno",
    prompt: "Qual é uma vantagem do `switch` com seta (`->`) introduzido no Java moderno?",
    options: [
      "Elimina o fall-through acidental (não precisa de `break`) e pode retornar um valor diretamente",
      "Só aceita números inteiros positivos",
      "Substitui completamente o uso de `try/catch`",
    ],
    correctIndex: 0,
    explanation: "No `switch` com `->`, apenas o ramo correspondente executa (sem fall-through) e toda a expressão pode ser atribuída a uma variável.",
    xp: 10,
  },
  {
    id: "fix-java-7",
    category: "fixacao",
    difficulty: "medio",
    track: "java",
    title: "HashMap vs TreeMap",
    prompt: "Quando faz mais sentido escolher `TreeMap` em vez de `HashMap`?",
    options: [
      "Quando você quer permitir chaves `null` com acesso O(1)",
      "Quando o mapa precisa ser sincronizado automaticamente entre threads",
      "Quando você precisa das chaves sempre ordenadas (ordem natural ou `Comparator`), aceitando busca O(log n)",
    ],
    correctIndex: 2,
    explanation: "`TreeMap` usa árvore rubro-negra mantendo as chaves ordenadas em O(log n) e não aceita chave `null` (com ordem natural). `HashMap` oferece O(1) médio sem ordem.",
    xp: 15,
  },
  {
    id: "fix-java-8",
    category: "fixacao",
    difficulty: "medio",
    track: "java",
    title: "Checked vs Unchecked Exceptions",
    prompt: "Qual é a diferença prática entre uma `IOException` e uma `IllegalArgumentException`?",
    options: [
      "Ambas são unchecked e nunca precisam ser tratadas",
      "`IOException` é checked (obriga `try/catch` ou `throws`); `IllegalArgumentException` herda de `RuntimeException` (unchecked)",
      "`IllegalArgumentException` só ocorre em tempo de compilação",
    ],
    correctIndex: 1,
    explanation: "Exceções que estendem `Exception` (mas não `RuntimeException`) são verificadas pelo compilador. Subclasses de `RuntimeException` são unchecked.",
    xp: 15,
  },
  {
    id: "fix-java-9",
    category: "fixacao",
    difficulty: "medio",
    track: "java",
    title: "Imutabilidade de String e StringBuilder",
    prompt: "Por que concatenar `String` com `+` dentro de um laço com 50.000 iterações prejudica a performance?",
    options: [
      "Porque `String` é imutável e cada concatenação aloca novos objetos/arrays na memória; `StringBuilder` reutiliza um buffer mutável",
      "Porque o operador `+` não funciona com `String` dentro de `for`",
      "Porque cada `+` dispara uma consulta ao sistema operacional",
    ],
    correctIndex: 0,
    explanation: "Em loops grandes, `s = s + x` copia todo o conteúdo anterior repetidamente (O(n²)). `StringBuilder.append()` mantém complexidade linear O(n).",
    xp: 15,
  },
  {
    id: "fix-java-10",
    category: "fixacao",
    difficulty: "medio",
    track: "java",
    title: "Interface com método default",
    prompt: "Para que servem métodos `default` em uma `interface` Java?",
    options: [
      "Tornar a interface instanciável com `new MinhaInterface()`",
      "Restringir o acesso do método apenas ao pacote `java.lang`",
      "Permitir adicionar novos métodos com implementação padrão sem quebrar classes existentes que já implementam a interface",
    ],
    correctIndex: 2,
    explanation: "Métodos `default` garantem evolução compatível de interfaces (como aconteceu em `Collection.stream()` no Java 8) sem obrigar todas as implementações a reescreverem código.",
    xp: 15,
  },
  {
    id: "fix-java-11",
    category: "fixacao",
    difficulty: "dificil",
    track: "java",
    title: "Sealed Classes e exaustividade",
    prompt: "Qual é o principal ganho arquitetural de declarar `public sealed interface Pagamento permits Pix, Cartao, Boleto`?",
    options: [
      "Impede que os objetos sejam serializados em JSON",
      "Restringe quais tipos podem implementar `Pagamento`, permitindo `switch` exaustivo sem `default` e modelagem segura de domínio",
      "Faz todas as subclasses virarem singletons automaticamente",
    ],
    correctIndex: 1,
    explanation: "`sealed` fecha a hierarquia de tipos. O compilador conhece todas as subclasses permitidas e verifica exaustividade no Pattern Matching de `switch`.",
    xp: 25,
  },
  {
    id: "fix-java-12",
    category: "fixacao",
    difficulty: "dificil",
    track: "java",
    title: "Type Erasure em Generics",
    prompt: "Por que `if (lista instanceof List<String>)` não compila em Java?",
    options: [
      "Por causa do Type Erasure: em tempo de execução, o tipo genérico `<String>` é apagado e a JVM vê apenas `List`",
      "Porque `instanceof` não funciona com interfaces",
      "Porque `List<String>` é um tipo primitivo",
    ],
    correctIndex: 0,
    explanation: "Generics em Java são verificados em compilação e apagados no bytecode (Type Erasure). Em runtime só é possível testar `instanceof List<?>`.",
    xp: 25,
  },
  {
    id: "fix-java-13",
    category: "fixacao",
    difficulty: "dificil",
    track: "java",
    title: "volatile vs AtomicInteger",
    prompt: "Se múltiplas threads executam `contador++` sobre um `volatile int contador`, o resultado final é garantidamente seguro?",
    options: [
      "Sim: `volatile` cria um lock exclusivo em todas as operações aritméticas",
      "Não: `volatile` só funciona em variáveis `boolean`",
      "Não: `volatile` garante visibilidade entre threads, mas `contador++` é leitura + soma + escrita (não atômico); use `AtomicInteger`",
    ],
    correctIndex: 2,
    explanation: "`volatile` assegura que leituras vejam a escrita mais recente na memória principal, mas não torna operações compostas (`++`) atômicas. `AtomicInteger.incrementAndGet()` usa CAS.",
    xp: 25,
  },
  {
    id: "fix-java-14",
    category: "fixacao",
    difficulty: "dificil",
    track: "java",
    title: "Regra PECS em Generics",
    prompt: "No princípio PECS (Producer Extends, Consumer Super), qual assinatura permite ler números de `List<Integer>` e `List<Double>`?",
    options: [
      "`double somar(List<? super Number> numeros)`",
      "`double somar(List<? extends Number> numeros)`",
      "`double somar(List<Number> numeros)`",
    ],
    correctIndex: 1,
    explanation: "`List<Integer>` não é subtipo de `List<Number>`. Como o método apenas lê (produz) `Number`, usa-se `? extends Number`.",
    xp: 25,
  },
  {
    id: "fix-java-15",
    category: "fixacao",
    difficulty: "especialista",
    track: "java",
    title: "Virtual Threads no Java moderno",
    prompt: "Por que Virtual Threads (Project Loom) escalam para centenas de milhares de tarefas de I/O bloqueante?",
    options: [
      "Porque eliminam o Garbage Collector e executam direto na GPU",
      "Porque transformam todo código síncrono em código single-threaded sem concorrência",
      "Porque são gerenciadas pela JVM e desmontadas da carrier thread durante bloqueios de I/O, custando apenas poucos KB de heap",
    ],
    correctIndex: 2,
    explanation: "Quando uma Virtual Thread bloqueia em I/O (rede, JDBC, sleep), a JVM estaciona sua stack na heap e libera a thread do SO (carrier) para outra Virtual Thread.",
    xp: 35,
  },
  {
    id: "fix-java-16",
    category: "fixacao",
    difficulty: "especialista",
    track: "java",
    title: "ScopedValue vs ThreadLocal",
    prompt: "Qual vantagem `ScopedValue` oferece sobre `ThreadLocal` ao trabalhar com milhares de Virtual Threads?",
    options: [
      "Permite mutar variáveis globais sem sincronização entre threads independentes",
      "É imutável, possui escopo léxico bem definido (sem vazamento de memória) e pode ser herdado sem custo por tarefas filhas",
      "Substitui completamente a necessidade de `ConcurrentHashMap`",
    ],
    correctIndex: 1,
    explanation: "`ThreadLocal` é mutável, fácil de vazar se esquecer `.remove()` e custoso de copiar em Virtual Threads. `ScopedValue` resolve os três problemas.",
    xp: 35,
  },
  {
    id: "fix-java-17",
    category: "fixacao",
    difficulty: "especialista",
    track: "java",
    title: "Stream Gatherers (Java 24/25)",
    prompt: "Qual limitação histórica da API de Streams o método `stream.gather(Gatherer)` resolve?",
    options: [
      "Permite criar operações intermediárias customizadas e com estado (como janelas deslizantes, lotes fixos e scan) de forma composável",
      "Permite executar queries SQL diretamente sem JDBC",
      "Substitui `Collector` eliminando operações terminais como `toList()`",
    ],
    correctIndex: 0,
    explanation: "Antes dos Gatherers, havia `Collector` para operações terminais customizadas, mas não havia um ponto de extensão equivalente para operações intermediárias como `windowFixed` ou `windowSliding`.",
    xp: 35,
  },
  {
    id: "fix-js-1",
    category: "fixacao",
    difficulty: "facil",
    track: "js",
    title: "Igualdade Estrita",
    prompt: "O que a expressão `5 === '5'` retorna em JavaScript?",
    options: ["true", "false", "undefined"],
    correctIndex: 1,
    explanation: "`===` compara valor e tipo sem coerção. Como `number` é diferente de `string`, retorna `false`.",
    xp: 10,
  },
  {
    id: "fix-js-2",
    category: "fixacao",
    difficulty: "facil",
    track: "js",
    title: "Métodos de Array",
    prompt: "Qual método transforma cada elemento de um array e retorna um novo array do mesmo tamanho?",
    options: ["array.map()", "array.filter()", "array.forEach()"],
    correctIndex: 0,
    explanation: "`map()` transforma cada item e devolve um novo array. `forEach()` retorna `undefined`.",
    xp: 10,
  },
  {
    id: "fix-css-1",
    category: "fixacao",
    difficulty: "facil",
    track: "html-css",
    title: "Box Model",
    prompt: "Qual propriedade CSS define o espaçamento EXTERNO entre um elemento e seus vizinhos?",
    options: ["padding", "margin", "border-spacing"],
    correctIndex: 1,
    explanation: "`margin` controla o espaço externo; `padding` controla o espaço interno entre conteúdo e borda.",
    xp: 10,
  },
  {
    id: "fix-web-1",
    category: "fixacao",
    difficulty: "facil",
    track: "web",
    title: "LocalStorage e Objetos",
    prompt: "Por que usamos `JSON.stringify()` antes de salvar um objeto no `localStorage`?",
    options: [
      "Porque o localStorage só armazena valores em formato string",
      "Para criptografar os dados com SHA-256",
      "Para converter o objeto em XML",
    ],
    correctIndex: 0,
    explanation: "A Web Storage API (`localStorage`) armazena apenas pares chave-valor do tipo `string`.",
    xp: 10,
  },

  // ── COMPLETE O CÓDIGO (Fill-in-the-blank) ───────────────────────────────────
  {
    id: "comp-java-1",
    category: "complete",
    difficulty: "facil",
    track: "java",
    title: "Complete o laço for-each",
    prompt: "Qual palavra-chave completa o laço para percorrer a lista `nomes`?",
    code: `List<String> nomes = List.of("Ana", "Bia", "Carlos");
___ (String nome : nomes) {
    System.out.println(nome);
}`,
    options: ["while", "for", "foreach"],
    correctIndex: 1,
    explanation: "Em Java, o enhanced for-each usa a palavra-chave `for (Tipo item : colecao)`.",
    xp: 15,
  },
  {
    id: "comp-java-2",
    category: "complete",
    difficulty: "medio",
    track: "java",
    title: "Complete o Stream filter",
    prompt: "Qual método completa o pipeline para manter apenas números pares?",
    code: `var nums = List.of(1, 2, 3, 4, 5, 6);
var pares = nums.stream()
    .___(n -> n % 2 == 0)
    .toList();`,
    options: ["map", "filter", "reduce"],
    correctIndex: 1,
    explanation: "`filter(Predicate)` seleciona apenas os elementos que retornam `true` na condição.",
    xp: 15,
  },
  {
    id: "comp-java-3",
    category: "complete",
    difficulty: "facil",
    track: "java",
    title: "Operador Ternário",
    prompt: "Qual símbolo completa a expressão ternária para definir o status de aprovação?",
    code: `double nota = 7.5;
String status = nota >= 7.0 ___ "Aprovado" : "Recuperação";`,
    options: ["?", "=>", "??"],
    correctIndex: 0,
    explanation: "O operador ternário em Java tem a forma `condicao ? valorSeVerdadeiro : valorSeFalso`.",
    xp: 15,
  },
  {
    id: "comp-java-4",
    category: "complete",
    difficulty: "facil",
    track: "java",
    title: "Adicionar item em ArrayList",
    prompt: "Qual método insere um novo elemento ao final do `ArrayList`?",
    code: `var tarefas = new ArrayList<String>();
tarefas.___("Estudar Java");
System.out.println(tarefas.size()); // 1`,
    options: ["push", "add", "append"],
    correctIndex: 1,
    explanation: "Em Java, coleções `List` usam `.add(elemento)`. (`push` é de pilhas/`Deque` e JS; `append` é de `StringBuilder`).",
    xp: 15,
  },
  {
    id: "comp-java-5",
    category: "complete",
    difficulty: "facil",
    track: "java",
    title: "Converter String para int",
    prompt: "Qual método estático converte a `String` `\"42\"` em um `int` primitivo?",
    code: `String texto = "42";
int numero = Integer.___(texto);`,
    options: ["toInt", "fromString", "parseInt"],
    correctIndex: 2,
    explanation: "`Integer.parseInt(String)` converte texto numérico em `int` primitivo (lançando `NumberFormatException` se inválido).",
    xp: 15,
  },
  {
    id: "comp-java-6",
    category: "complete",
    difficulty: "medio",
    track: "java",
    title: "Valor padrão no Map",
    prompt: "Qual método busca a contagem de uma palavra no mapa retornando `0` caso ela ainda não exista?",
    code: `Map<String, Integer> freq = new HashMap<>();
int atual = freq.___("java", 0);
freq.put("java", atual + 1);`,
    options: ["findOrZero", "getOrDefault", "getIfPresent"],
    correctIndex: 1,
    explanation: "`Map.getOrDefault(chave, padrao)` evita `NullPointerException` ao retornar o valor padrão quando a chave não existe.",
    xp: 20,
  },
  {
    id: "comp-java-7",
    category: "complete",
    difficulty: "medio",
    track: "java",
    title: "Fechamento automático com try-with-resources",
    prompt: "Qual sintaxe garante que o `BufferedReader` seja fechado automaticamente mesmo em caso de exceção?",
    code: `___ (var reader = Files.newBufferedReader(caminho)) {
    return reader.readLine();
}`,
    options: ["using", "with", "try"],
    correctIndex: 2,
    explanation: "O `try (Recurso r = ...)` (try-with-resources) fecha automaticamente qualquer objeto que implemente `AutoCloseable`.",
    xp: 20,
  },
  {
    id: "comp-java-8",
    category: "complete",
    difficulty: "medio",
    track: "java",
    title: "Ordenação com Comparator",
    prompt: "Qual método estático de `Comparator` ordena produtos pelo preço em ordem crescente?",
    code: `produtos.sort(Comparator.___(Produto::preco));`,
    options: ["comparing", "orderBy", "sortBy"],
    correctIndex: 0,
    explanation: "`Comparator.comparing(extrator)` cria um comparador limpo usando method reference (e pode ser encadeado com `.reversed()` ou `.thenComparing()`).",
    xp: 20,
  },
  {
    id: "comp-java-9",
    category: "complete",
    difficulty: "dificil",
    track: "java",
    title: "Pattern Matching com guarda (when)",
    prompt: "Qual palavra-chave contextual completa a condição extra (guard) no `switch` moderno?",
    code: `String classificar(Object obj) {
    return switch (obj) {
        case String s ___ s.isBlank() -> "Texto vazio";
        case String s -> "Texto: " + s;
        default -> "Outro tipo";
    };
}`,
    options: ["if", "when", "where"],
    correctIndex: 1,
    explanation: "No Pattern Matching for `switch` (Java 21+), usa-se a cláusula `when` para refinar um padrão com uma expressão booleana.",
    xp: 30,
  },
  {
    id: "comp-java-10",
    category: "complete",
    difficulty: "dificil",
    track: "java",
    title: "Agrupamento e contagem com Collectors",
    prompt: "Qual combinação completa o `collect` para contar quantos pedidos existem por status?",
    code: `Map<Status, Long> porStatus = pedidos.stream()
    .collect(Collectors.___(Pedido::status, Collectors.counting()));`,
    options: ["partitioningBy", "toMap", "groupingBy"],
    correctIndex: 2,
    explanation: "`Collectors.groupingBy(classificador, downstream)` agrupa os elementos por chave e aplica um coletor secundário (como `counting()`).",
    xp: 30,
  },
  {
    id: "comp-java-11",
    category: "complete",
    difficulty: "dificil",
    track: "java",
    title: "Construtor compacto em Record",
    prompt: "Complete a validação no construtor compacto do `record` para impedir preços negativos:",
    code: `public record Produto(String nome, double preco) {
    public Produto {
        if (preco < 0) ___ new IllegalArgumentException("Preço inválido");
    }
}`,
    options: ["throws", "throw", "raise"],
    correctIndex: 1,
    explanation: "`throw` lança uma instância de exceção; `throws` é usado apenas na assinatura de métodos para declarar exceções lançáveis.",
    xp: 30,
  },
  {
    id: "comp-java-12",
    category: "complete",
    difficulty: "dificil",
    track: "java",
    title: "Encadeamento assíncrono com CompletableFuture",
    prompt: "Qual método transforma o resultado de um `CompletableFuture` em outro valor sem bloquear a thread?",
    code: `CompletableFuture<String> futuro = buscarUsuarioAsync(id)
    .___(usuario -> usuario.nome().toUpperCase());`,
    options: ["thenApply", "thenRun", "join"],
    correctIndex: 0,
    explanation: "`thenApply` recebe o valor e retorna um novo valor transformado; `thenRun` ignora o resultado; `join` bloqueia a thread atual.",
    xp: 30,
  },
  {
    id: "comp-java-13",
    category: "complete",
    difficulty: "especialista",
    track: "java",
    title: "Executor de Virtual Threads",
    prompt: "Qual factory method de `Executors` cria uma nova Virtual Thread para cada tarefa submetida?",
    code: `try (var executor = Executors.___()) {
    executor.submit(() -> processarRequisicao());
}`,
    options: [
      "newFixedThreadPool",
      "newVirtualThreadPerTaskExecutor",
      "newCachedVirtualPool",
    ],
    correctIndex: 1,
    explanation: "`Executors.newVirtualThreadPerTaskExecutor()` cria uma Virtual Thread dedicada por tarefa e implementa `AutoCloseable`, aguardando todas terminarem ao sair do `try`.",
    xp: 40,
  },
  {
    id: "comp-java-14",
    category: "complete",
    difficulty: "especialista",
    track: "java",
    title: "Dividindo Stream em lotes com Gatherers",
    prompt: "Qual gatherer embutido no Java 24/25 agrupa elementos de um `Stream` em listas fixas de tamanho 3?",
    code: `var lotes = List.of(1, 2, 3, 4, 5, 6).stream()
    .gather(Gatherers.___(3))
    .toList(); // [[1, 2, 3], [4, 5, 6]]`,
    options: ["batchBy", "chunkOf", "windowFixed"],
    correctIndex: 2,
    explanation: "`Gatherers.windowFixed(n)` particiona o stream em listas sequenciais não sobrepostas de tamanho `n`.",
    xp: 40,
  },
  {
    id: "comp-java-15",
    category: "complete",
    difficulty: "especialista",
    track: "java",
    title: "Binding de ScopedValue",
    prompt: "Complete a chamada para associar um `usuarioId` ao escopo dinâmico da execução atual:",
    code: `static final ScopedValue<String> USER_ID = ScopedValue.newInstance();

ScopedValue.___(USER_ID, "usr-99").run(() -> {
    System.out.println(USER_ID.get());
});`,
    options: ["where", "bind", "with"],
    correctIndex: 0,
    explanation: "`ScopedValue.where(chave, valor).run(...)` (ou `.call(...)`) define o valor apenas durante a execução do bloco e o limpa automaticamente ao sair.",
    xp: 40,
  },
  {
    id: "comp-js-1",
    category: "complete",
    difficulty: "facil",
    track: "js",
    title: "Complete a Arrow Function",
    prompt: "Qual sintaxe completa a função que retorna o dobro de `x`?",
    code: `const dobrar = (x) ___ x * 2;
console.log(dobrar(7)); // 14`,
    options: ["->", "=>", "::"],
    correctIndex: 1,
    explanation: "Arrow functions em JavaScript usam `=>` (fat arrow), e não `->` (que é de Java).",
    xp: 15,
  },
  {
    id: "comp-js-2",
    category: "complete",
    difficulty: "facil",
    track: "js",
    title: "Complete o reduce",
    prompt: "Qual valor inicial deve ser passado no `reduce` para somar os preços corretamente?",
    code: `const precos = [10, 20, 30];
const total = precos.reduce((acc, p) => acc + p, ___);`,
    options: ["0", "[]", "null"],
    correctIndex: 0,
    explanation: "Como estamos somando números, o acumulador `acc` deve iniciar em `0`.",
    xp: 15,
  },
  {
    id: "comp-css-1",
    category: "complete",
    difficulty: "facil",
    track: "html-css",
    title: "Centralizar com Flexbox",
    prompt: "Qual propriedade centraliza os itens no eixo vertical (cruzado) em um flex container?",
    code: `.card {
  display: flex;
  justify-content: center;
  ___: center;
}`,
    options: ["align-items", "text-align", "vertical-align"],
    correctIndex: 0,
    explanation: "`align-items: center` alinha os filhos no eixo cruzado do Flexbox.",
    xp: 15,
  },
  {
    id: "comp-web-1",
    category: "complete",
    difficulty: "facil",
    track: "web",
    title: "Impedir reload do formulário",
    prompt: "Qual método impede que o navegador recarregue a página ao enviar o `<form>`?",
    code: `form.addEventListener("submit", (event) => {
  event.___();
  console.log("Enviado via JS!");
});`,
    options: ["stopPropagation", "preventDefault", "cancelSubmit"],
    correctIndex: 1,
    explanation: "`event.preventDefault()` cancela o comportamento padrão do navegador (recarregar a página no submit).",
    xp: 15,
  },

  // ── IDENTIFIQUE O ERRO (Caça ao Bug) ────────────────────────────────────────
  {
    id: "err-java-1",
    category: "erro",
    difficulty: "facil",
    track: "java",
    title: "Bug na comparação de String",
    prompt: "Por que o `if` abaixo pode falhar mesmo quando o usuário digita 'admin'?",
    code: `String entrada = new String("admin");
if (entrada == "admin") {
    System.out.println("Acesso liberado");
}`,
    options: [
      "Faltou ponto e vírgula após o if",
      "`==` compara referências de objetos em vez do texto; deveria ser `entrada.equals(\"admin\")`",
      "`String` não pode ser usada dentro de `if` em Java",
    ],
    correctIndex: 1,
    explanation: "`new String(\"admin\")` cria um novo objeto na heap. `==` compara endereços de memória; `.equals()` compara o conteúdo.",
    xp: 15,
  },
  {
    id: "err-java-2",
    category: "erro",
    difficulty: "facil",
    track: "java",
    title: "IndexOutOfBoundsException",
    prompt: "Qual é o erro no laço abaixo que causa `ArrayIndexOutOfBoundsException`?",
    code: `int[] notas = {8, 9, 10};
for (int i = 0; i <= notas.length; i++) {
    System.out.println(notas[i]);
}`,
    options: [
      "O operador deveria ser `i < notas.length`, pois o último índice válido é 2",
      "Arrays em Java começam no índice 1",
      "`notas.length` deveria ser `notas.size()`",
    ],
    correctIndex: 0,
    explanation: "Um array de tamanho 3 tem índices `0, 1, 2`. Usar `<= notas.length` tenta acessar `notas[3]`, que não existe.",
    xp: 15,
  },
  {
    id: "err-java-3",
    category: "erro",
    difficulty: "facil",
    track: "java",
    title: "Divisão inteira inesperada",
    prompt: "Por que o código abaixo imprime `2.0` em vez de `2.5`?",
    code: `int a = 5;
int b = 2;
double resultado = a / b;
System.out.println(resultado);`,
    options: [
      "Porque `double` não aceita casas decimais em Java",
      "Porque `a / b` faz divisão entre dois `int` (resultando em `2`) antes de converter para `double`; faça `(double) a / b`",
      "Porque `System.out.println` arredonda automaticamente para baixo",
    ],
    correctIndex: 1,
    explanation: "A divisão de dois inteiros descarta a parte fracionária. Só depois o `2` é promovido para `2.0`. Converter um dos operandos para `double` resolve.",
    xp: 15,
  },
  {
    id: "err-java-4",
    category: "erro",
    difficulty: "facil",
    track: "java",
    title: "Fall-through no switch clássico",
    prompt: "O que acontece no `switch` clássico abaixo quando `nivel` é `1`?",
    code: `int nivel = 1;
switch (nivel) {
    case 1:
        System.out.println("Básico");
    case 2:
        System.out.println("Intermediário");
    default:
        System.out.println("Outro");
}`,
    options: [
      "Gera erro de compilação obrigatório",
      "Imprime apenas `Básico` e encerra normalmente",
      "Imprime os três textos por falta de `break` após cada `case` (fall-through)",
    ],
    correctIndex: 2,
    explanation: "No `switch` clássico com `:`, sem `break` a execução continua nos casos seguintes. Prefira `switch` com seta (`->`) para evitar esse bug.",
    xp: 15,
  },
  {
    id: "err-java-5",
    category: "erro",
    difficulty: "medio",
    track: "java",
    title: "Modificando List.of()",
    prompt: "O que ocorre ao executar o código abaixo?",
    code: `List<String> frutas = List.of("Maçã", "Banana");
frutas.add("Uva");`,
    options: [
      "Lança `UnsupportedOperationException`, pois `List.of()` retorna uma lista imutável",
      "Adiciona `\"Uva\"` normalmente ao final da lista",
      "Substitui `\"Banana\"` por `\"Uva\"`",
    ],
    correctIndex: 0,
    explanation: "`List.of(...)` cria uma coleção estruturalmente imutável. Para modificar, envolva em `new ArrayList<>(List.of(...))`.",
    xp: 20,
  },
  {
    id: "err-java-6",
    category: "erro",
    difficulty: "medio",
    track: "java",
    title: "ConcurrentModificationException no for-each",
    prompt: "Por que remover elementos de um `ArrayList` dentro de um `for-each` falha em runtime?",
    code: `var nomes = new ArrayList<>(List.of("Ana", "Bob", "Bia"));
for (String nome : nomes) {
    if (nome.startsWith("B")) {
        nomes.remove(nome);
    }
}`,
    options: [
      "`startsWith` não pode ser chamado dentro de `if`",
      "Alterar a estrutura da lista durante a iteração quebra o `Iterator` (fail-fast), lançando `ConcurrentModificationException`; use `removeIf`",
      "`ArrayList` não possui o método `remove(Object)`",
    ],
    correctIndex: 1,
    explanation: "O `Iterator` interno detecta alteração externa na lista. A solução idiomática em Java moderno é `nomes.removeIf(n -> n.startsWith(\"B\"))`.",
    xp: 20,
  },
  {
    id: "err-java-7",
    category: "erro",
    difficulty: "medio",
    track: "java",
    title: "equals sem hashCode no HashSet",
    prompt: "Uma classe `Cliente` sobrescreveu `equals()` comparando `cpf`, mas NÃO sobrescreveu `hashCode()`. Qual problema surge ao usá-la em um `HashSet`?",
    options: [
      "O `HashSet` não compila sem `hashCode()`",
      "O `equals()` passa a comparar apenas referências de memória",
      "Dois objetos `Cliente` com o mesmo `cpf` podem cair em buckets diferentes e aparecer duplicados no `HashSet`",
    ],
    correctIndex: 2,
    explanation: "O contrato de Java exige: se `a.equals(b)` é `true`, então `a.hashCode() == b.hashCode()`. Sem isso, coleções baseadas em hash falham na busca e deduplicação.",
    xp: 20,
  },
  {
    id: "err-java-8",
    category: "erro",
    difficulty: "dificil",
    track: "java",
    title: "Armadilha do Optional.orElse()",
    prompt: "Por que `criarUsuarioPadrao()` é executado abaixo mesmo quando o usuário JÁ existe no `Optional`?",
    code: `Optional<Usuario> opt = Optional.of(usuarioExistente);
Usuario u = opt.orElse(criarUsuarioPadrao());`,
    options: [
      "`Optional.of` sempre retorna vazio quando recebe um objeto",
      "`orElse` avalia o argumento imediatamente (eager); para avaliação preguiçosa (lazy), use `orElseGet(() -> criarUsuarioPadrao())`",
      "`orElse` executa o método duas vezes por padrão",
    ],
    correctIndex: 1,
    explanation: "Em Java, argumentos de método são avaliados antes da chamada. `orElseGet(Supplier)` só invoca a função se o `Optional` estiver vazio.",
    xp: 30,
  },
  {
    id: "err-java-9",
    category: "erro",
    difficulty: "dificil",
    track: "java",
    title: "Reuso de Stream consumido",
    prompt: "O que acontece na segunda linha que usa a variável `s`?",
    code: `Stream<Integer> s = List.of(1, 2, 3).stream();
long total = s.count();
var lista = s.toList();`,
    options: [
      "Lança `IllegalStateException: stream has already been operated upon or closed`",
      "Retorna uma lista vazia `[]` silenciosamente",
      "Reprocessa os mesmos 3 elementos normalmente",
    ],
    correctIndex: 0,
    explanation: "Um `Stream` só pode ser consumido uma única vez por uma operação terminal. Para reutilizar os dados, crie um novo `.stream()` a partir da coleção.",
    xp: 30,
  },
  {
    id: "err-java-10",
    category: "erro",
    difficulty: "dificil",
    track: "java",
    title: "Cache de Integer (-128 a 127)",
    prompt: "Por que `a == b` imprime `true`, mas `c == d` imprime `false`?",
    code: `Integer a = 100, b = 100;
Integer c = 200, d = 200;
System.out.println(a == b); // true
System.out.println(c == d); // false`,
    options: [
      "`Integer` só suporta valores até 127",
      "Há um bug no compilador `javac` com múltiplas declarações na mesma linha",
      "A JVM faz cache de `Integer` entre -128 e 127; fora dessa faixa, autoboxing cria objetos distintos — compare wrappers com `.equals()`",
    ],
    correctIndex: 2,
    explanation: "`Integer.valueOf()` reutiliza instâncias de `-128` a `127`. Para `200`, cria dois objetos separados, fazendo `==` retornar `false`.",
    xp: 30,
  },
  {
    id: "err-java-11",
    category: "erro",
    difficulty: "dificil",
    track: "java",
    title: "Precisão com new BigDecimal(double)",
    prompt: "Qual problema existe ao calcular dinheiro usando `new BigDecimal(0.1)`?",
    code: `var preco = new BigDecimal(0.1);
System.out.println(preco);
// 0.1000000000000000055511151231257827021181583404541015625`,
    options: [
      "`BigDecimal` não deve ser usado para valores monetários",
      "O literal `double` `0.1` já entra impreciso em binário; use `new BigDecimal(\"0.1\")` ou `BigDecimal.valueOf(0.1)`",
      "Faltou chamar `.round()` no construtor",
    ],
    correctIndex: 1,
    explanation: "`0.1` em IEEE 754 `double` é uma dízima binária. Passar `String` (`\"0.1\"`) ou usar `BigDecimal.valueOf(0.1)` preserva o valor decimal exato.",
    xp: 30,
  },
  {
    id: "err-java-12",
    category: "erro",
    difficulty: "especialista",
    track: "java",
    title: "Mutação de chave em HashMap",
    prompt: "Por que `mapa.get(chave)` retorna `null` na última linha?",
    code: `var chave = new ChaveMutavel("A");
var mapa = new HashMap<ChaveMutavel, String>();
mapa.put(chave, "valor");
chave.setCodigo("B"); // altera o campo usado no hashCode()
System.out.println(mapa.get(chave)); // null`,
    options: [
      "O `HashMap` apaga automaticamente qualquer objeto cujo setter é chamado",
      "Faltou chamar `mapa.refresh()` após alterar a chave",
      "Alterar o campo usado no `hashCode()` muda o bucket calculado no `get()`, deixando a entrada perdida no bucket antigo",
    ],
    correctIndex: 2,
    explanation: "Chaves de `HashMap` e elementos de `HashSet` devem ser imutáveis (como `String` ou `record`). Mudar o `hashCode` após inserção corrompe a busca.",
    xp: 40,
  },
  {
    id: "err-java-13",
    category: "erro",
    difficulty: "especialista",
    track: "java",
    title: "Efeito colateral em parallelStream()",
    prompt: "Por que o código abaixo pode perder elementos ou lançar `ArrayIndexOutOfBoundsException`?",
    code: `List<Integer> destino = new ArrayList<>();
IntStream.range(0, 10_000)
    .parallel()
    .forEach(destino::add);`,
    options: [
      "`IntStream.range` não suporta `.parallel()`",
      "`ArrayList` não é thread-safe; múltiplas threads do `ForkJoinPool` fazem `add()` concorrente — use `.boxed().toList()` em vez de mutação externa",
      "`forEach` não aceita method reference",
    ],
    correctIndex: 1,
    explanation: "Mutar estado compartilhado não sincronizado dentro de `parallelStream()` causa race conditions. Prefira coletores puros (`.toList()`, `.collect()`).",
    xp: 40,
  },
  {
    id: "err-java-14",
    category: "erro",
    difficulty: "especialista",
    track: "java",
    title: "Double-Checked Locking sem volatile",
    prompt: "Por que o Singleton com Double-Checked Locking abaixo pode expor um objeto parcialmente inicializado a outra thread?",
    code: `private static Config instancia; // sem volatile!
public static Config get() {
    if (instancia == null) {
        synchronized (Config.class) {
            if (instancia == null) instancia = new Config();
        }
    }
    return instancia;
}`,
    options: [
      "Sem `volatile`, a JVM/CPU pode reordenar instruções e publicar a referência antes de o construtor terminar; adicione `volatile` (ou use holder estático)",
      "`synchronized (Config.class)` não bloqueia métodos estáticos",
      "Dois `if` aninhados sempre causam deadlock",
    ],
    correctIndex: 0,
    explanation: "Pelo Java Memory Model, `volatile` estabelece a barreira happens-before que impede reordenação entre alocação, construção e publicação da referência.",
    xp: 40,
  },
  {
    id: "err-java-15",
    category: "erro",
    difficulty: "especialista",
    track: "java",
    title: "Deadlock por ordem de locks",
    prompt: "Se a Thread 1 chama `transferir(contaA, contaB, 50)` ao mesmo tempo que a Thread 2 chama `transferir(contaB, contaA, 30)`, o que pode acontecer?",
    code: `void transferir(Conta origem, Conta destino, int valor) {
    synchronized (origem) {
        synchronized (destino) {
            origem.debitar(valor);
            destino.creditar(valor);
        }
    }
}`,
    options: [
      "A JVM detecta e funde os dois blocos `synchronized` automaticamente",
      "Lança `ArithmeticException` ao debitar concorrentemente",
      "Deadlock: Thread 1 trava `contaA` esperando `contaB` enquanto Thread 2 trava `contaB` esperando `contaA`; fixe uma ordem global (ex.: por ID)",
    ],
    correctIndex: 2,
    explanation: "Espera circular entre locks causa deadlock. Ordenar consistentemente os locks (ex.: travar sempre primeiro a conta de menor `id`) elimina o ciclo.",
    xp: 40,
  },
  {
    id: "err-js-1",
    category: "erro",
    difficulty: "facil",
    track: "js",
    title: "Reatribuição de const",
    prompt: "O que acontece ao executar este código JavaScript?",
    code: `const pontos = 10;
pontos = pontos + 5;
console.log(pontos);`,
    options: [
      "Imprime 15 normalmente",
      "Lança `TypeError: Assignment to constant variable` porque `const` não pode ser reatribuída",
      "Imprime `undefined`",
    ],
    correctIndex: 1,
    explanation: "Variáveis que mudam de valor precisam ser declaradas com `let`, não `const`.",
    xp: 20,
  },
  {
    id: "err-js-2",
    category: "erro",
    difficulty: "medio",
    track: "js",
    title: "Retorno implícito de objeto",
    prompt: "Por que a arrow function abaixo retorna `undefined`?",
    code: `const criarUsuario = (nome) => { nome: nome };
console.log(criarUsuario("Ana"));`,
    options: [
      "As chaves `{}` são interpretadas como bloco de função; para retornar objeto direto, envolva em parênteses `({ ... })`",
      "Arrow functions não podem retornar objetos",
      "Faltou a palavra `var` antes de `nome`",
    ],
    correctIndex: 0,
    explanation: "Sem parênteses `({ nome })`, o JS interpreta `{}` como corpo da função (com `nome:` como label) sem `return`, retornando `undefined`.",
    xp: 20,
  },
  {
    id: "err-web-1",
    category: "erro",
    difficulty: "facil",
    track: "web",
    title: "Seletor sem cerquilha (#)",
    prompt: "Por que `document.querySelector(\"salvar\")` retorna `null` no código abaixo?",
    code: `// HTML: <button id="salvar">Salvar</button>
const btn = document.querySelector("salvar");
btn.addEventListener("click", () => alert("Oi"));`,
    options: [
      "`querySelector` precisa do `#` para selecionar por ID: `document.querySelector(\"#salvar\")`",
      "`addEventListener` não funciona em `<button>`",
      "Deveria usar `document.querySelectorAll`",
    ],
    correctIndex: 0,
    explanation: "`querySelector(\"salvar\")` procura uma tag `<salvar>`. Para IDs, o seletor CSS exige `#salvar`.",
    xp: 20,
  },
  {
    id: "fix-linux-1",
    category: "fixacao",
    difficulty: "facil",
    track: "linux-terminal",
    title: "Redirecionamento > vs >>",
    prompt: "Qual operador adiciona texto ao FINAL de um arquivo sem apagar o conteúdo anterior?",
    options: [">", ">>", "|"],
    correctIndex: 1,
    explanation: "`>>` faz append no arquivo. `>` sobrescreve o conteúdo inteiro e `|` envia a saída para outro comando.",
    xp: 10,
  },
  {
    id: "comp-linux-1",
    category: "complete",
    difficulty: "medio",
    track: "linux-terminal",
    title: "Permissão segura de chave SSH",
    prompt: "Qual comando completa a proteção de uma chave privada `id_rsa` para que somente o dono possa ler e escrever?",
    code: `chmod ___ ~/.ssh/id_rsa`,
    options: ["777", "600", "444"],
    correctIndex: 1,
    explanation: "`600` (`rw-------`) garante leitura e escrita apenas para o proprietário, bloqueando grupo e outros.",
    xp: 15,
  },
  {
    id: "fix-devops-1",
    category: "fixacao",
    difficulty: "medio",
    track: "devops",
    title: "Multi-stage build no Docker",
    prompt: "Qual é o principal benefício de usar multi-stage build em um `Dockerfile`?",
    options: [
      "Gerar uma imagem final muito menor e mais segura, sem compiladores ou dependências de desenvolvimento",
      "Permitir rodar dois bancos de dados na mesma porta",
      "Eliminar a necessidade de definir um `CMD` ou `ENTRYPOINT`",
    ],
    correctIndex: 0,
    explanation: "Multi-stage compila em um estágio intermediário e copia apenas o artefato final para uma imagem enxuta.",
    xp: 15,
  },
  {
    id: "err-devops-1",
    category: "erro",
    difficulty: "medio",
    track: "devops",
    title: "Cache quebrado no Dockerfile",
    prompt: "Por que o build abaixo reinstala `npm ci` toda vez que qualquer arquivo `.js` muda?",
    code: `FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm ci`,
    options: [
      "`COPY . .` vem antes de `RUN npm ci`, invalidando o cache da camada de dependências a cada edição no código",
      "`node:22-alpine` não suporta `npm ci`",
      "Faltou usar `COPY --force`",
    ],
    correctIndex: 0,
    explanation: "Copie primeiro `package*.json`, rode `npm ci` e só depois execute `COPY . .`.",
    xp: 20,
  },
  {
    id: "fix-sec-1",
    category: "fixacao",
    difficulty: "medio",
    track: "seguranca",
    title: "Defesa contra Path Traversal",
    prompt: "Um usuário envia `arquivo=../../etc/passwd`. Qual validação bloqueia o ataque corretamente?",
    options: [
      "Resolver o caminho absoluto com `path.resolve(baseDir, arquivo)` e verificar se começa com `baseDir + path.sep`",
      "Apenas verificar se o nome termina com `.txt` usando `includes('.txt')`",
      "Codificar o nome em Base64 antes de exibir",
    ],
    correctIndex: 0,
    explanation: "Normalizar o caminho absoluto com `path.resolve` e garantir que ele permaneça dentro do diretório base neutraliza `../`.",
    xp: 15,
  },
  {
    id: "err-sec-1",
    category: "erro",
    difficulty: "medio",
    track: "seguranca",
    title: "Vulnerabilidade de IDOR",
    prompt: "Qual falha de segurança existe na rota abaixo?",
    code: `function buscarFatura(usuarioLogado, faturaId) {
  return banco.faturas.find((f) => f.id === faturaId);
}`,
    options: [
      "IDOR: não verifica se `fatura.ownerId === usuarioLogado.id`, permitindo acessar faturas de terceiros",
      "Faltou usar `async/await` no `find`",
      "Faltou criptografar o número do ID",
    ],
    correctIndex: 0,
    explanation: "Sempre valide autorização no nível do objeto (`f.ownerId === usuarioLogado.id`) antes de retornar dados privados.",
    xp: 20,
  },
];
