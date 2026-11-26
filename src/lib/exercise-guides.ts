import type { TrackSlug } from "./track-meta";

export interface ExerciseGuide {
  /** Nome curto do conceito técnico ensinado neste exercício */
  conceptTitle: string;
  /** Mini-aula direta explicando como o conceito funciona antes de codar */
  howItWorks: string;
  /** Exemplo de sintaxe (em outro cenário, para ensinar sem entregar a resposta pronta) */
  syntaxExample: string;
  /** 3 dicas progressivas: [1: Por onde começar, 2: Montando a lógica, 3: Estrutura/detalhe final] */
  hints: [string, string, string];
  /** Armadilha ou erro mais comum de iniciantes neste exercício */
  commonMistake: string;
}

function buildJavaGuide(num: number): ExerciseGuide | null {
  if (num >= 1 && num <= 14) {
    const specific: Partial<Record<number, ExerciseGuide>> = {
      1: {
        conceptTitle: "Anatomia do Java (`class`, `main`, `println`, `print`, `printf`)",
        howItWorks:
          "Todo programa Java executável começa em `public static void main(String[] args)`. Use `println` para imprimir com quebra de linha, `print` para permanecer na mesma linha e `printf(Locale.US, ...)` para formatar valores (`%s`, `%d`, `%.2f`, `%n`).",
        syntaxExample: `System.out.print("Status: ");\nSystem.out.println("ATIVO");\nSystem.out.printf(Locale.US, "Taxa: %.2f%%%n", 12.5);`,
        hints: [
          "Mantenha todo o seu código executável dentro das chaves do método `main`.",
          "Teste a diferença entre `print` (sem pular linha) e `println` (pulando linha).",
          "No `printf`, lembre-se de terminar a máscara com `%n` para quebrar a linha de forma portável.",
        ],
        commonMistake: "Esquecer o `;` no fim da instrução ou escrever `string` com `s` minúsculo.",
      },
      8: {
        conceptTitle: "Pegadinha: Divisão Inteira (`5 / 2`) e Concatenação Acidental",
        howItWorks:
          "Quando os dois lados de `/` são `int`, o Java descarta as casas decimais (`5 / 2` vira `2`). E ao somar `\"Total: \" + 10 + 5` sem parênteses, a avaliação da esquerda para a direita concatena tudo como texto (`\"Total: 105\"`).",
        syntaxExample: `double real = (double) 5 / 2; // 2.5\nSystem.out.println("Total: " + (10 + 5)); // Total: 15`,
        hints: [
          "Converta pelo menos um operando para `double` (`5.0 / 2` ou `(double) a / b`) antes de dividir.",
          "Envolva somas/subtrações entre parênteses quando estiverem junto de uma `String` no `println`.",
          "Compare a saída corrigida linha a linha com o resultado esperado.",
        ],
        commonMistake: "Fazer `(double) (a / b)` — isso converte tarde demais, depois que `a / b` já truncou para inteiro!",
      },
      11: {
        conceptTitle: "Pegadinha: Integer Overflow (`MAX_VALUE + 1`) e `Math.addExact`",
        howItWorks:
          "Um `int` ocupa 32 bits (`-2.147.483.648` até `2.147.483.647`). Se somar `1` no limite máximo, o bit de sinal vira e o número fica negativo sem avisar! Promova para `long` ou use `Math.addExact` para detectar estouro.",
        syntaxExample: `long seguro = (long) Integer.MAX_VALUE + 1L; // 2147483648`,
        hints: [
          "Converta um dos operandos para `(long)` ANTES de realizar a soma.",
          "Use o sufixo `L` em literais grandes (ex.: `3_000_000_000L`).",
          "Se quiser falhar com segurança em vez de estourar silenciosamente, use `Math.addExact(a, b)`.",
        ],
        commonMistake: "Escrever `long x = Integer.MAX_VALUE + 1;` sem `(long)` ou `1L` — a soma estoura em `int` antes de guardar em `long`!",
      },
      14: {
        conceptTitle: "Pegadinha: Imprecisão de `double` (`0.1 + 0.2`) vs `BigDecimal`",
        howItWorks:
          "Números `double` usam base binária (IEEE 754), onde frações como `0.1` são dízimas periódicas (`0.1 + 0.2` vira `0.30000000000000004`). Para dinheiro, instancie sempre `new BigDecimal(\"0.10\")` passando `String`!",
        syntaxExample: `BigDecimal a = new BigDecimal("0.10");\nBigDecimal b = new BigDecimal("0.20");\nSystem.out.println(a.add(b)); // 0.30`,
        hints: [
          "Importe `java.math.BigDecimal`.",
          "Passe o valor monetário entre aspas (`new BigDecimal(\"0.10\")`), nunca como `double` literal.",
          "Use `.add()`, `.subtract()` e `.multiply()` pois `BigDecimal` é um objeto imutável.",
        ],
        commonMistake: "Usar `new BigDecimal(0.1)` sem aspas — isso carrega toda a imprecisão binária do `double` para dentro do `BigDecimal`!",
      },
    };
    if (specific[num]) return specific[num]!;
    return {
      conceptTitle: "Os 8 Tipos Primitivos, Literais, Casting e Strings",
      howItWorks:
        "Domine cada tipo primitivo (`byte`, `short`, `int`, `long` com `L`, `float` com `f`, `double`, `char` com `'A'` e `boolean`), conversões explícitas com `(tipo)` e métodos imutáveis de `String`.",
      syntaxExample: `long protocolo = 9_000_000_001L;\nfloat peso = 2.5f;\nchar nivel = 'S';\nint parteInteira = (int) 19.99; // 19`,
      hints: [
        "Verifique o tipo exato pedido em cada passo do enunciado (atenção para `L` em `long`, `f` em `float` e aspas simples em `char`).",
        "Lembre-se que métodos de `String` (`.trim()`, `.toUpperCase()`) retornam uma nova `String`.",
        "Confira o formato exato da saída esperada.",
      ],
      commonMistake: "Confundir `'A'` (`char`, aspas simples) com `\"A\"` (`String`, aspas duplas) ou esquecer o sufixo `L` em literais `long` grandes.",
    };
  }

  if (num >= 15 && num <= 24) {
    const specific: Partial<Record<number, ExerciseGuide>> = {
      18: {
        conceptTitle: "Pegadinha: Unboxing de `null` e `NullPointerException`",
        howItWorks:
          "Enquanto `int` vale `0` por padrão e jamais é `null`, um Wrapper `Integer` pode ser `null`. Ao fazer `int total = 100 - desconto;` com `desconto == null`, o compilador chama `desconto.intValue()` invisivelmente e quebra!",
        syntaxExample: `Integer desconto = null;\nint seguro = (desconto != null) ? desconto : 0;\nint total = 100 - seguro;`,
        hints: [
          "Verifique `variavelWrapper != null` (ou `Objects.requireNonNullElse(v, 0)`) antes de converter para primitivo.",
          "Nunca faça aritmética direta em um Wrapper que veio de fonte externa sem tratar ausência.",
          "Imprima o resultado seguro no formato esperado.",
        ],
        commonMistake: "Achar que um `Integer` nulo vira `0` sozinho no unboxing — ele sempre lança `NullPointerException`!",
      },
      20: {
        conceptTitle: "Pegadinha Clássica: *Integer Cache* (`-128` a `127`) com `==` vs `.equals()`",
        howItWorks:
          "No autoboxing `Integer x = valor;`, a JVM reutiliza objetos cacheados entre `-128` e `127` (`100 == 100` dá `true`), mas cria novos objetos na Heap fora dessa faixa (`128 == 128` dá `false`!).",
        syntaxExample: `Integer n1 = 128;\nInteger n2 = 128;\nSystem.out.println(n1 == n2);      // false (endereços diferentes)\nSystem.out.println(n1.equals(n2)); // true  (mesmo valor)`,
        hints: [
          "Para objetos Wrapper (`Integer`, `Long`, `Double`), `==` compara referências de memória, não valor numérico.",
          "Troque `==` por `.equals(...)` (ou `Objects.equals(a, b)` se puder haver `null`).",
          "Confira ambas as linhas pedidas na saída esperada.",
        ],
        commonMistake: "Testar um sistema só com IDs pequenos (`1..50`), achar que `id1 == id2` funciona em `Integer` e quebrar em produção no ID `128`!",
      },
    };
    if (specific[num]) return specific[num]!;
    return {
      conceptTitle: "Classes Wrapper, Stack vs Heap, Autoboxing e Comparação Segura",
      howItWorks:
        "Wrappers (`Integer`, `Long`, `Double`, `Boolean`, `Character`) encapsulam primitivos como objetos na Heap, oferecendo métodos utilitários (`parseInt`, `isDigit`, `compare`), mas exigem `.equals()` (ou `.compareTo() == 0` no `BigDecimal`) e cuidado com `null`.",
      syntaxExample: `Integer a = Integer.valueOf(250);\nInteger b = Integer.valueOf(250);\nboolean iguais = a.equals(b); // true`,
      hints: [
        "Use `.equals()` para comparar conteúdo de `String` e Wrappers (em `BigDecimal`, prefira `a.compareTo(b) == 0` para ignorar escala `10.0` vs `10.00`).",
        "Em loops intensivos de soma, prefira primitivo (`long`) em vez de Wrapper (`Long`) para evitar milhares de alocações na Heap.",
        "Valide todos os casos listados no enunciado.",
      ],
      commonMistake: "Usar `.equals()` em `BigDecimal` esperando que `new BigDecimal(\"10.0\").equals(new BigDecimal(\"10.00\"))` seja `true` (dá `false` por causa da escala; use `compareTo`!).",
    };
  }

  if (num >= 25 && num <= 34) {
    return {
      conceptTitle: "Condicionais, Curto-Circuito (`&&`) e Switch Moderno (`->`)",
      howItWorks:
        "Ordene cadeias `if / else if / else` do caso mais restritivo ao mais geral, coloque checagens de `!= null` à esquerda do `&&` (curto-circuito) e prefira `switch` com seta (`case X -> ...`) para evitar vazamento (*fall-through*).",
      syntaxExample: `if (cupom != null && !cupom.isBlank()) {\n    // seguro contra NPE\n}\nString nivel = switch (codigo) {\n    case 1 -> "BRONZE";\n    case 2 -> "PRATA";\n    default -> "PADRAO";\n};`,
      hints: [
        "Preste atenção aos limites inclusivos (`>=` vs `>`).",
        "No `&&`, se a primeira parte for `false`, a segunda nem roda — aproveite isso para proteger chamadas em variáveis que podem ser `null`.",
        "No `switch` moderno retornando valor, finalize a instrução `String x = switch (...) { ... };` com ponto e vírgula.",
      ],
      commonMistake: "Esquecer o `break` em um `switch` tradicional com `:` fazendo os `case` seguintes executarem em cascata.",
    };
  }

  if (num >= 35 && num <= 50) {
    return {
      conceptTitle: "Métodos, Classes do Zero & Os 4 Pilares de POO",
      howItWorks:
        "Modele classes coesas (Abstração), proteja atributos com `private` e validações de invariantes (Encapsulamento), reutilize hierarquias legítimas com `extends`/`super` (Herança) e programe para contratos `interface`/`@Override` (Polimorfismo).",
      syntaxExample: `interface Pagamento { String processar(double valor); }\nclass Pix implements Pagamento {\n    @Override public String processar(double v) { return "PIX: " + v; }\n}`,
      hints: [
        "Ao declarar classes auxiliares no mesmo arquivo `ExercicioXX.java`, escreva `class Produto { ... }` (sem `public`, pois só `ExercicioXX` é `public` no arquivo).",
        "Use `this.campo = campo;` no construtor e valide argumentos inválidos antes de atribuir.",
        "Em polimorfismo, referencie pelo tipo da superclasse ou `interface` para chamar o método sobrescrito.",
      ],
      commonMistake: "Declarar duas classes `public` no mesmo arquivo `.java` (o compilador exige apenas uma `public class` com o nome do arquivo).",
    };
  }

  if (num >= 51 && num <= 60) {
    return {
      conceptTitle: "Laços de Repetição (`for`, `while`, `break/continue` e `StringBuilder`)",
      howItWorks:
        "Controle início, condição de parada e passo com precisão (cuidado com *off-by-one* `<` vs `<=`). Inicialize acumuladores fora do laço e use `StringBuilder` quando concatenar textos em muitas iterações.",
      syntaxExample: `int soma = 0;\nfor (int i = 1; i <= 10; i++) {\n    if (i % 2 != 0) continue;\n    soma += i;\n}`,
      hints: [
        "Declare contadores e acumuladores antes de abrir o laço.",
        "Em laços `while`, garanta que a variável da condição seja atualizada em todos os caminhos para não travar em loop infinito.",
        "Ao simular objetos em rodadas, chame os métodos do objeto dentro do laço e imprima o resumo ao final.",
      ],
      commonMistake: "Zerar a variável acumuladora dentro do laço em vez de antes dele.",
    };
  }

  if (num >= 61 && num <= 74) {
    return {
      conceptTitle: "Estruturas de Dados (`Array`, `ArrayList`, `Set`, `Map` e `Deque`)",
      howItWorks:
        "Use `T[]` para tamanho fixo, `ArrayList<T>` para listas dinâmicas (sempre com Wrappers em primitivos: `List<Integer>`), `HashSet<T>` para itens únicos, `HashMap<K, V>` para busca rápida por chave e `ArrayDeque<T>` para filas/pilhas.",
      syntaxExample: `Map<String, Integer> estoque = new HashMap<>();\nestoque.put("Teclado", estoque.getOrDefault("Teclado", 0) + 1);`,
      hints: [
        "Lembre-se: `List.of(...)` cria lista imutável (`.add` lança `UnsupportedOperationException`); envolva em `new ArrayList<>(List.of(...))` se precisar alterar.",
        "Para remover itens filtrados de uma lista sem `ConcurrentModificationException`, prefira `lista.removeIf(item -> ...)`.",
        "Em `Set` e chaves de `Map` com classes próprias, sobrescreva `equals` e `hashCode`.",
      ],
      commonMistake: "Tentar remover elementos com `lista.remove(...)` dentro de um `for (var item : lista)` tradicional.",
    };
  }

  if (num >= 75 && num <= 80) {
    return {
      conceptTitle: "Exceções de Domínio, Enums Ricos e API `java.time`",
      howItWorks:
        "Capture falhas recuperáveis com `try / catch / finally`, crie exceções expressivas (`extends RuntimeException`), adicione campos/métodos aos seus `enum` e manipule datas de forma imutável com `LocalDate`, `Period` e `DateTimeFormatter`.",
      syntaxExample: `LocalDate vencimento = LocalDate.of(2026, 5, 10);\nLocalDate pagoEm = vencimento.plusDays(3);`,
      hints: [
        "Objetos `LocalDate` são imutáveis: guarde o retorno de `.plusDays(...)` em uma variável.",
        "Capture exceções mais específicas antes das mais genéricas.",
        "Em `enum`, o construtor é sempre implícita ou explicitamente privado.",
      ],
      commonMistake: "Chamar `data.plusDays(5);` sem reatribuir `data = data.plusDays(5);`.",
    };
  }

  return {
    conceptTitle: "Java 25 Moderno: Records, Lambdas, Streams, Optional & Pattern Matching",
    howItWorks:
      "Modele dados imutáveis com `record`, encadeie transformações declarativas com `.stream().filter(...).map(...).toList()`, expresse retornos ausentes com `Optional<T>` e combine `sealed interface` com `switch` exaustivo.",
    syntaxExample: `record Item(String nome, BigDecimal preco) {}\nvar caros = itens.stream().filter(i -> i.preco().compareTo(limite) >= 0).toList();`,
    hints: [
      "Em um `record`, os métodos de acesso têm o nome exato do campo (`item.nome()`, sem prefixo `get`).",
      "Use `Collectors.groupingBy(...)` para agrupar coleções em um `Map` em uma única passada.",
      "Prefira `optional.orElse(...)` ou `optional.orElseThrow(...)` em vez de chamar `.get()` às cegas.",
    ],
    commonMistake: "Chamar `optional.get()` sem checar presença — isso troca `NullPointerException` por `NoSuchElementException`!",
  };
}

function buildJsGuide(num: number): ExerciseGuide | null {
  if (num >= 1 && num <= 12) {
    return {
      conceptTitle: "Fundamentos & Os 7 Tipos Primitivos do JavaScript",
      howItWorks:
        "Use `const` por padrão e `let` quando precisar reatribuir. Domine `number`, `bigint` (`10n`), `string` (com template literals `` `${}` ``), `boolean`, `undefined` vs `null`, `symbol` e conversões explícitas (`Number()`, `String()`).",
      syntaxExample: `const produto = "Monitor";\nconst qtd = Number("2");\nconsole.log(\`\${produto}: \${qtd} un.\`);`,
      hints: [
        "Não misture `BigInt` (`10n`) diretamente com `number` (`5`) na mesma conta sem converter explícita e conscientemente.",
        "Use crases (`` ` ``) quando quiser interpolar `${expressao}`.",
        "No `parseInt(texto, 10)`, informe sempre a base `10`.",
      ],
      commonMistake: "Colocar números ou `true`/`false` entre aspas transformando-os acidentalmente em `string`.",
    };
  }

  if (num >= 13 && num <= 22) {
    return {
      conceptTitle: "Coerção, Wrappers JS, `===`, Truthy/Falsy e `NaN`",
      howItWorks:
        "Evite coerção implícita surpresa (`\"10\" + 5 === \"105\"`, `typeof null === \"object\"`, `new Boolean(false)` sendo objeto *truthy*!). Prefira sempre `===`, `Boolean(x)` / `Number(x)` sem `new`, e `Number.isNaN(x)`.",
      syntaxExample: `const soma = Number("10") + 5; // 15\nconst invalido = Number.isNaN(Number("abc")); // true`,
      hints: [
        "Lembre-se dos 8 valores *falsy*: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined` e `NaN` (arrays `[]` e objetos `{}` vazios são *truthy*!).",
        "Nunca compare `x === NaN` (sempre dá `false`); use `Number.isNaN(x)`.",
        "Objetos e arrays são copiados por referência; primitivos são copiados por valor.",
      ],
      commonMistake: "Usar `isNaN(\"abc\")` global (que faz coerção) em vez de `Number.isNaN(valor)`.",
    };
  }

  if (num >= 23 && num <= 32) {
    return {
      conceptTitle: "Condicionais, Curto-Circuito, `??` (Nullish) e `?.` (Optional Chaining)",
      howItWorks:
        "Enquanto `valor || padrao` substitui qualquer valor *falsy* (estragando `0` ou `\"\"` válidos!), o operador `valor ?? padrao` só aciona o fallback se `valor` for `null` ou `undefined`. Combine com `obj?.prop` para leitura segura.",
      syntaxExample: `const desconto = pedido.desconto ?? 0; // preserva 0!\nconst cidade = cliente?.endereco?.cidade ?? "Sem cidade";`,
      hints: [
        "Troque `||` por `??` sempre que `0`, `false` ou `\"\"` forem valores legítimos de negócio.",
        "Use `?.` antes de acessar propriedades de objetos opcionais.",
        "No `switch`, não esqueça o `break` em cada `case`.",
      ],
      commonMistake: "Escrever `const frete = valorFrete || 15;` — quando a promoção dá frete grátis (`0`), o `||` cobra `15`!",
    };
  }

  if (num >= 33 && num <= 48) {
    return {
      conceptTitle: "Funções, Closures, Classes Modernas & Os 4 Pilares de POO",
      howItWorks:
        "Domine funções, *Arrow Functions*, *Closures*, objetos e classes ES2022+ com `constructor`, campos privados reais `#saldo` (Encapsulamento), Abstração, `extends`/`super` (Herança) e sobrescrita polimórfica.",
      syntaxExample: `class Conta {\n  #saldo = 0;\n  depositar(v) { if (v > 0) this.#saldo += v; }\n  get saldo() { return this.#saldo; }\n}`,
      hints: [
        "Em métodos de objeto literal que usam `this`, prefira sintaxe de método `falar() { ... }` em vez de arrow function (que não tem `this` próprio).",
        "Campos iniciados com `#` são privados de verdade na engine JS — acesse-os apenas dentro da `class`.",
        "Na subclasse com `extends`, chame `super(...)` antes de usar `this` no `constructor`.",
      ],
      commonMistake: "Esquecer o `return` em uma função ou arrow function com chaves `{ ... }`, retornando `undefined`.",
    };
  }

  if (num >= 49 && num <= 58) {
    return {
      conceptTitle: "Laços de Repetição (`for`, `while`, `for...of` e `Object.entries`)",
      howItWorks:
        "Para percorrer valores de arrays use `for (const item of lista)`. Para objetos literais, use `Object.keys(obj)`, `Object.values(obj)` ou `Object.entries(obj)` (evite `for...in` em arrays!).",
      syntaxExample: `for (const [chave, valor] of Object.entries(precos)) {\n  console.log(\`\${chave}: \${valor}\`);\n}`,
      hints: [
        "Use `let` para contadores e acumuladores que mudam a cada iteração.",
        "`for...in` percorre chaves em texto (`\"0\"`, `\"1\"`) e propriedades herdadas — em arrays use sempre `for...of`.",
        "Use `continue` para pular registros inválidos e `break` para encerrar assim que encontrar o que busca.",
      ],
      commonMistake: "Usar `const i = 0` no cabeçalho de um `for (const i = 0; i < n; i++)` (lança `TypeError` no incremento `i++`).",
    };
  }

  if (num >= 59 && num <= 72) {
    return {
      conceptTitle: "Estruturas de Dados: Arrays Imutáveis, `Set` e `Map`",
      howItWorks:
        "Diferencie métodos mutáveis (`push`, `splice`, `sort`) de imutáveis (`slice`, `map`, `filter`, `reduce`, `toSorted`). Use `Set` para remover duplicatas em `O(1)` e `Map` para dicionários rápidos.",
      syntaxExample: `const ordenados = [...numeros].sort((a, b) => a - b);\nconst unicos = [...new Set(tags)];`,
      hints: [
        "Em números, `.sort()` sem função comparadora ordena como texto (`10` vem antes de `2`!); passe sempre `(a, b) => a - b`.",
        "No `.reduce((acc, item) => ..., valorInicial)`, passe sempre o `valorInicial` (ex.: `0` ou `{}`).",
        "`slice(inicio, fim)` copia sem alterar o original; `splice(inicio, qtd)` altera o array original!",
      ],
      commonMistake: "Chamar `[10, 2, 30].sort()` sem comparador numérico.",
    };
  }

  if (num >= 73 && num <= 77) {
    return {
      conceptTitle: "Tratamento de Erros, JSON Seguro, Imutabilidade & `Intl`",
      howItWorks:
        "Proteja `JSON.parse` com `try / catch`, crie erros expressivos (`extends Error`), congele configurações críticas com `Object.freeze` e formate moedas/datas com a API nativa `Intl`.",
      syntaxExample: `try {\n  const dados = JSON.parse(entrada);\n} catch (err) {\n  console.log("JSON inválido:", err.message);\n}`,
      hints: [
        "O bloco `finally` roda tanto em caso de sucesso quanto de erro.",
        "Ao estender `Error`, chame `super(mensagem)` e defina `this.name = this.constructor.name`.",
        "Lembre-se que `Object.freeze` é raso (*shallow*): congele objetos internos se precisar de imutabilidade profunda.",
      ],
      commonMistake: "Chamar `JSON.parse` em string vinda do usuário sem `try/catch`, derrubando o processo Node.js.",
    };
  }

  return {
    conceptTitle: "Event Loop, Promises, `async/await` & Arquitetura Assíncrona",
    howItWorks:
      "Entenda a prioridade do Event Loop (código síncrono → microtasks `Promise` → timers `setTimeout`), use `async/await` com `try/catch` e dispare operações independentes em paralelo com `Promise.all`.",
    syntaxExample: `const [perfil, pedidos] = await Promise.all([\n  buscarPerfil(id),\n  buscarPedidos(id),\n]);`,
    hints: [
      "Não faça dois `await` em série quando a segunda chamada não depende do resultado da primeira — use `Promise.all`!",
      "Use `Promise.allSettled` quando quiser os resultados individuais mesmo se uma das promessas falhar.",
      "No Cache LRU com `Map`, o `Map` do JS preserva ordem de inserção: deletar e reinserir move a chave para o topo mais recente!",
    ],
    commonMistake: "Esquecer o `await` antes de uma função `async`, recebendo `Promise { <pending> }` em vez do valor resolvido.",
  };
}

function buildSpecializedGuide(trackSlug: TrackSlug, num: number): ExerciseGuide | null {
  if (trackSlug === "spring-boot") {
    return {
      conceptTitle:
        num <= 5
          ? "Inversão de Controle (IoC), Interfaces e Beans Stateless"
          : num <= 10
            ? "Contratos REST, DTOs em Records, Validação e @ControllerAdvice"
            : num <= 15
              ? "Regras com BigDecimal, Transações (@Transactional) e Concorrência (@Version)"
              : num <= 20
                ? "Segurança RBAC/JWT, Prevenção de IDOR e Paginação"
                : "Testes Unitários com Fake Repository, Idempotência e Observabilidade",
      howItWorks:
        "No ecossistema Spring Boot profissional, isolamos regras de negócio no `Service` injetando contratos (`interface`) via construtor, expomos apenas DTOs imutáveis (`record`), garantimos exatidão com `BigDecimal` e protegemos estado concorrente.",
      syntaxExample: `record CriarPedidoDTO(String clienteId, BigDecimal valor) {}\nclass PedidoService {\n    private final PedidoRepository repo;\n    PedidoService(PedidoRepository repo) { this.repo = repo; }\n}`,
      hints: [
        "Siga os comentários `// TODO:` na ordem numérica do arquivo `ExercicioXX.java`.",
        "Nunca guarde dados específicos de um usuário em atributos mutáveis de um `Service` singleton.",
        "Valide todos os cenários de sucesso e erro exigidos na saída esperada.",
      ],
      commonMistake: "Expor a entidade interna direto na resposta da API ou usar `double` para cálculos financeiros.",
    };
  }

  if (trackSlug === "react-nextjs") {
    return {
      conceptTitle:
        num <= 5
          ? "UI Declarativa (`UI = f(state)`), Props, Composição e Keys Estáveis"
          : num <= 10
            ? "Estado Imutável (`useState`), Atualizador Funcional e Formulários"
            : num <= 15
              ? "Ciclo de Efeitos (`useEffect`), Cleanup e Estados Assíncronos"
              : num <= 20
                ? "Context API, Next.js App Router, Server vs Client e URL State"
                : "Arquitetura de Componentes Ricos e Dashboard Administrativo",
      howItWorks:
        "Em React e Next.js nunca remendamos o DOM manualmente em vários lugares: atualizamos o estado de forma **imutável** (`[...prev, novo]`, `prev => prev + 1`) e deixamos a função de renderização projetar a nova interface.",
      syntaxExample: `// Evite 0 && <Badge /> (renderiza "0"!); prefira ternário ou > 0:\nconst badgeHtml = notificacoes > 0 ? \`<span>\${notificacoes}</span>\` : "";`,
      hints: [
        "Abra a aba `script.js` e localize os blocos `// TODO:`.",
        "Sempre crie novos arrays/objetos ao atualizar estado em vez de mutar com `.push()` ou `.sort()` in-place.",
        "Teste interagir com os botões/campos no Preview ao lado após clicar em Executar.",
      ],
      commonMistake: "Usar o índice do array (`index`) como `key` em listas que permitem remover, filtrar ou reordenar itens.",
    };
  }

  if (trackSlug === "devops" && num <= 6) {
    return {
      conceptTitle: "Fundamentos de Execução: Processos, Portas, Logs e Containers",
      howItWorks:
        "Todo pipeline CI/CD e orquestrador depende de 3 contratos básicos do sistema operacional: código de saída (`0` = sucesso, `!= 0` = erro), separação entre `stdout` e `stderr`, e escutar em `0.0.0.0` (todas as interfaces) dentro de containers.",
      syntaxExample: `const host = env.HOST || "0.0.0.0"; // acessível fora do container!\nconst port = Number(env.PORT || 3000);`,
      hints: [
        "Leia atentamente o cenário descrito no `README.md` e complete os `// TODO:` em `exercicioXX.js`.",
        "Lembre-se: `127.0.0.1` dentro de um container aceita conexões apenas do próprio container!",
        "Confira se a saída impressa bate exatamente com o bloco de Resultado esperado.",
      ],
      commonMistake: "Retornar código `0` quando uma checagem crítica falha, fazendo o pipeline publicar um build quebrado.",
    };
  }

  if (trackSlug === "seguranca" && num <= 6) {
    return {
      conceptTitle: "Mentalidade Defensiva: Tríade CIA, Allowlist, Hashing & Auth (401 vs 403)",
      howItWorks:
        "Segurança começa no design: valide entradas por **Allowlist** (nunca `.replace(\"<script>\", \"\")` ingênuo), diferencie Encoding (Base64) de Hash (SHA-256/scrypt) e Criptografia (AES), e nunca revele se o e-mail existe ou não em erros de login.",
      syntaxExample: `const valido = /^[a-zA-Z0-9_]{3,20}$/.test(usuario); // Allowlist estrita!`,
      hints: [
        "Analise a vulnerabilidade ou conceito nos comentários `// TODO:` de `exercicioXX.js`.",
        "`401 Unauthorized` = não autenticado (quem é você?); `403 Forbidden` = autenticado, mas sem permissão.",
        "Mensagens de erro para o cliente devem ser genéricas; detalhes técnicos ficam apenas no log interno.",
      ],
      commonMistake: "Achar que Base64 protege dados sensíveis ou tentar limpar payloads maliciosos removendo palavras proibidas uma única vez.",
    };
  }

  return null;
}

const HTML_CSS_GUIDES: Record<number, ExerciseGuide> = {
  1: {
    conceptTitle: "Estrutura Básica de um Documento HTML5",
    howItWorks:
      "Toda página HTML começa com `<!DOCTYPE html>`, tem `<head>` (metadados e `<title>`) e `<body>` (o que aparece na tela, como títulos `<h1>` e parágrafos `<p>`).",
    syntaxExample: `<!DOCTYPE html>\n<html lang="pt-BR">\n<head><title>Minha Página</title></head>\n<body>\n  <h1>Olá, mundo!</h1>\n  <p>Meu primeiro parágrafo.</p>\n</body>\n</html>`,
    hints: [
      "Localize a tag `<body>` no `index.html` — tudo que o usuário vê vai dentro dela.",
      "Adicione um `<h1>` com o seu nome e logo abaixo um `<p>` se apresentando.",
      "Confira no Preview ao Vivo se o título aparece grande e o parágrafo abaixo dele.",
    ],
    commonMistake: "Escrever `<h1>` ou `<p>` dentro do `<head>` em vez do `<body>`.",
  },
  2: {
    conceptTitle: "Listas (ul/ol/li) e Links (a)",
    howItWorks:
      "Use `<ul>` para listas com marcadores ou `<ol>` para numeradas, sempre com itens `<li>` dentro. Para links, use `<a href=\"https://...\">Texto</a>`.",
    syntaxExample: `<ul>\n  <li><a href="https://developer.mozilla.org" target="_blank">MDN Web Docs</a></li>\n  <li>HTML & CSS</li>\n</ul>`,
    hints: [
      "Crie uma lista com `<ul>` e adicione pelo menos 3 itens `<li>` dentro.",
      "Para criar um link clicável, use `<a href=\"...\">Nome do link</a>`.",
      "Use `target=\"_blank\" rel=\"noopener\"` se quiser que o link abra em nova aba.",
    ],
    commonMistake: "Esquecer o atributo `href` na tag `<a>` (sem `href`, o texto não vira link clicável).",
  },
  3: {
    conceptTitle: "Tags Semânticas e Imagens Acessíveis",
    howItWorks:
      "Em vez de usar `<div>` para tudo, use `<header>`, `<main>`, `<section>`, `<article>` e `<footer>`. Em imagens (`<img>`), sempre preencha `src` e `alt` (descrição para leitores de tela).",
    syntaxExample: `<header><h1>Meu Portfólio</h1></header>\n<main>\n  <img src="https://picsum.photos/300/180" alt="Foto ilustrativa de paisagem">\n</main>\n<footer>Feito com HTML5</footer>`,
    hints: [
      "Divida o conteúdo dentro do `<body>` usando `<header>`, `<main>` e `<footer>`.",
      "Adicione uma tag `<img>` com um endereço válido em `src` e uma descrição clara em `alt`.",
      "Confira no preview se a imagem carrega e se a hierarquia visual faz sentido.",
    ],
    commonMistake: "Deixar o atributo `alt` vazio em imagens informativas ou esquecer que `<img>` não tem tag de fechamento `</img>`.",
  },
  4: {
    conceptTitle: "Primeiros Estilos CSS (Cores e Tipografia)",
    howItWorks:
      "No CSS, você escolhe o elemento pelo seletor (`body`, `h1`, `.classe`) e define propriedades entre chaves: `color` (cor do texto), `background-color` (fundo) e `font-size` (tamanho).",
    syntaxExample: `body {\n  background-color: #f8fafc;\n  color: #0f172a;\n  font-family: system-ui, sans-serif;\n}\nh1 { color: #2563eb; }`,
    hints: [
      "Abra a aba `style.css` no editor.",
      "Estilize o `body` com uma cor de fundo suave e cor de texto com bom contraste.",
      "Aplique estilos específicos no `h1` e nos parágrafos `p` (`font-size`, `line-height`, `color`).",
    ],
    commonMistake: "Esquecer o ponto e vírgula `;` no final de uma propriedade CSS, o que pode invalidar a linha seguinte.",
  },
  5: {
    conceptTitle: "Box Model (Padding, Border e Margin)",
    howItWorks:
      "`padding` é o espaço **interno** (entre o texto e a borda), `border` é a borda do elemento, e `margin` é o espaço **externo** (afastando outros elementos).",
    syntaxExample: `.card {\n  padding: 20px;\n  border: 2px solid #cbd5e1;\n  border-radius: 12px;\n  margin: 16px 0;\n}`,
    hints: [
      "Aplique uma classe (ex: `.card`) em uma `<div>` ou `<section>` no HTML.",
      "No CSS, defina `padding`, `border` e `margin` para enxergar claramente a diferença entre espaço interno e externo.",
      "Use `box-sizing: border-box;` para o padding não aumentar a largura total além do esperado.",
    ],
    commonMistake: "Confundir `margin` (fora da borda) com `padding` (dentro da borda).",
  },
  6: {
    conceptTitle: "Botões Interativos e Pseudo-classe :hover",
    howItWorks:
      "A pseudo-classe `:hover` aplica estilos quando o mouse passa por cima do elemento. Combine com `transition` no estado normal para a mudança de cor ficar suave.",
    syntaxExample: `.btn {\n  background: #2563eb;\n  color: white;\n  padding: 10px 18px;\n  border: none;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.2s, transform 0.2s;\n}\n.btn:hover {\n  background: #1d4ed8;\n  transform: translateY(-2px);\n}`,
    hints: [
      "Crie um `<button class=\"btn\">` no HTML e estilize cor, padding, borda e `cursor: pointer` no CSS.",
      "Crie a regra `.btn:hover` alterando a cor de fundo ou aplicando um leve `transform`.",
      "Adicione `transition: all 0.2s ease;` na regra base `.btn` para suavizar a animação.",
    ],
    commonMistake: "Colocar `transition` só dentro do `:hover` (a volta fica brusca) ou colocar espaço entre `.btn` e `:hover`.",
  },
  7: {
    conceptTitle: "Formulários Acessíveis (form, label e input)",
    howItWorks:
      "Associe cada `<label for=\"id\">` ao `<input id=\"id\">` correspondente. Assim, clicar no rótulo foca o campo e leitores de tela anunciam corretamente o que digitar.",
    syntaxExample: `<form class="contato">\n  <label for="email">E-mail</label>\n  <input id="email" type="email" required placeholder="voce@exemplo.com">\n  <button type="submit">Enviar</button>\n</form>`,
    hints: [
      "Crie um `<form>` com `<label>` + `<input>` para Nome, E-mail e um `<textarea>` para Mensagem.",
      "Conecte cada `label` ao campo usando `for=\"...\"` igual ao `id=\"...\"`.",
      "Estilize os inputs no CSS com `width: 100%`, `padding`, `border` e `:focus`.",
    ],
    commonMistake: "Usar só `placeholder` sem `<label>` — assim que o usuário começa a digitar, o rótulo desaparece!",
  },
  8: {
    conceptTitle: "Tabelas Semânticas e Estilizadas",
    howItWorks:
      "Estruture tabelas com `<thead>` (cabeçalho com `<th>`) e `<tbody>` (linhas `<tr>` com células `<td>`). No CSS, `border-collapse: collapse;` une as bordas e `tr:nth-child(even)` cria linhas zebradas.",
    syntaxExample: `table { width: 100%; border-collapse: collapse; }\nth, td { padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }\ntbody tr:nth-child(even) { background: #f8fafc; }`,
    hints: [
      "Monte a estrutura `<table>` → `<thead>` (`<tr>`/`<th>`) → `<tbody>` (`<tr>`/`<td>`).",
      "No CSS, aplique `border-collapse: collapse;` e `padding` em `th, td`.",
      "Destaque o cabeçalho com cor de fundo e adicione efeito zebra com `tbody tr:nth-child(even)`.",
    ],
    commonMistake: "Esquecer `border-collapse: collapse;`, deixando bordas duplas com espaços estranhos entre as células.",
  },
  9: {
    conceptTitle: "Flexbox: Barra de Navegação Horizontal",
    howItWorks:
      "Aplicar `display: flex` no container coloca os filhos lado a lado. Use `justify-content: space-between` para jogar o logo à esquerda e o menu à direita, e `align-items: center` para alinhar verticalmente.",
    syntaxExample: `.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.nav-links {\n  display: flex;\n  gap: 16px;\n  list-style: none;\n}`,
    hints: [
      "Crie um `<nav class=\"navbar\">` com o logo em um elemento e os 3 links em outro grupo (`<div>` ou `<ul>`).",
      "Aplique `display: flex; justify-content: space-between; align-items: center;` na `.navbar`.",
      "Aplique `display: flex; gap: 16px;` no container dos links para espaçá-los.",
    ],
    commonMistake: "Colocar `display: flex` nos links individuais em vez do container pai (`.navbar`).",
  },
  10: {
    conceptTitle: "Flexbox: Centralização Perfeita",
    howItWorks:
      "Para centralizar nos dois eixos, dê uma altura ao container (ex: `min-height: 100vh`) e combine `display: flex`, `justify-content: center` (horizontal) e `align-items: center` (vertical).",
    syntaxExample: `.tela {\n  min-height: 100vh;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}`,
    hints: [
      "Crie um container ocupando a tela toda (`min-height: 100vh`) e um card dentro dele.",
      "No container pai, adicione `display: flex; justify-content: center; align-items: center;`.",
      "Estilize o card central com largura máxima, padding e sombra.",
    ],
    commonMistake: "Esquecer de definir altura (`min-height: 100vh`) no container — sem altura, o eixo vertical não tem espaço para centralizar.",
  },
  11: {
    conceptTitle: "CSS Grid: Galeria de Cards",
    howItWorks:
      "`display: grid` organiza itens em linhas e colunas. `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` cria colunas que se adaptam automaticamente à largura disponível!",
    syntaxExample: `.galeria {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 16px;\n}`,
    hints: [
      "Crie um container `.galeria` com 4 a 6 elementos `.card` dentro.",
      "Aplique `display: grid`, `grid-template-columns` e `gap: 16px` no `.galeria`.",
      "Estilize cada `.card` com fundo, borda arredondada e padding.",
    ],
    commonMistake: "Usar larguras fixas (`width: 300px`) nos cards dentro do Grid em vez de deixar o Grid controlar a largura com `1fr`.",
  },
  12: {
    conceptTitle: "Responsividade com Media Queries",
    howItWorks:
      "Media Queries aplicam regras CSS apenas quando a tela atinge determinada largura — por exemplo, `@media (max-width: 640px)` muda colunas para 1 coluna no celular.",
    syntaxExample: `.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }\n@media (max-width: 640px) {\n  .grid { grid-template-columns: 1fr; }\n}`,
    hints: [
      "Monte primeiro o layout padrão (desktop ou mobile-first).",
      "Adicione `@media (max-width: 640px) { ... }` (ou `min-width`) alterando colunas, tamanho de fonte ou direção do flex.",
      "Redimensione a janela/preview para ver o layout se adaptando.",
    ],
    commonMistake: "Colocar a `@media` antes da regra padrão com a mesma especificidade (a regra de baixo acaba sobrescrevendo a media query).",
  },
  13: {
    conceptTitle: "Variáveis CSS (:root e var())",
    howItWorks:
      "Declare variáveis com dois hifens dentro de `:root` (`--cor-primaria: #2563eb;`) e reutilize em qualquer regra com `var(--cor-primaria)`.",
    syntaxExample: `:root {\n  --cor-primaria: #2563eb;\n  --espaco: 16px;\n}\n.btn { background: var(--cor-primaria); padding: var(--espaco); }`,
    hints: [
      "Crie um bloco `:root { ... }` no topo do `style.css` com cores e espaçamentos.",
      "Substitua valores fixos nos elementos usando `var(--nome-da-variavel)`.",
      "Teste mudar a cor no `:root` e veja todos os elementos atualizarem juntos!",
    ],
    commonMistake: "Esquecer os dois hifens (`--`) no nome da variável ou esquecer de envolver com `var(...)` ao usar.",
  },
  14: {
    conceptTitle: "Posicionamento Fixed e Sticky",
    howItWorks:
      "`position: sticky; top: 0;` mantém o elemento preso no topo enquanto você rola a página (sem tirá-lo do fluxo). `position: fixed;` fixa o elemento em relação à janela (ex: botão flutuante).",
    syntaxExample: `.topo {\n  position: sticky;\n  top: 0;\n  background: white;\n  z-index: 10;\n}`,
    hints: [
      "Adicione conteúdo suficiente na página (ou `min-height: 150vh`) para existir barra de rolagem.",
      "Aplique `position: sticky; top: 0;` no cabeçalho (ou `position: fixed; bottom: 20px; right: 20px;` em um botão).",
      "Role o preview para confirmar que o elemento permanece visível.",
    ],
    commonMistake: "Usar `position: sticky` sem definir `top: 0` — sem `top`/`bottom`, o `sticky` não gruda!",
  },
  15: {
    conceptTitle: "Desafio Final: Cartão de Perfil Completo",
    howItWorks:
      "Junte tudo: HTML semântico (`<article>`), variáveis CSS no `:root`, Box Model, Flexbox para alinhar avatar/nome/botões, `:hover` nos botões e bordas/sombras suaves.",
    syntaxExample: `.perfil {\n  max-width: 340px;\n  padding: 24px;\n  border-radius: 16px;\n  box-shadow: 0 10px 25px rgba(0,0,0,0.08);\n  text-align: center;\n}`,
    hints: [
      "Monte a estrutura no HTML: avatar/foto, nome, cargo, bio curta, métricas ou tags e botão de contato.",
      "Centralize o cartão na tela com Flexbox e defina cores no `:root`.",
      "Capriche nos espaçamentos (`padding`, `gap`) e no efeito `:hover` do botão.",
    ],
    commonMistake: "Deixar texto encostado nas bordas do card — dê sempre um `padding` generoso (`20px`–`24px`) e `gap` entre os blocos.",
  },
};

const WEB_GUIDES: Record<number, ExerciseGuide> = {
  1: {
    conceptTitle: "Selecionando Elementos com querySelector e textContent",
    howItWorks:
      "`document.querySelector(\"#id\")` busca o primeiro elemento HTML que combina com o seletor CSS. Depois, alterar `.textContent` muda o texto exibido na tela instantaneamente.",
    syntaxExample: `const titulo = document.querySelector("#titulo");\ntitulo.textContent = "Novo título via JS!";`,
    hints: [
      "Confira no `index.html` qual é o `id` ou tag do título (ex: `h1` ou `#titulo`).",
      "No `script.js`, selecione o elemento com `const titulo = document.querySelector(...)`.",
      "Atribua o novo texto usando `titulo.textContent = \"...\";`.",
    ],
    commonMistake: "Esquecer o `#` para IDs ou `.` para classes dentro do `querySelector`.",
  },
  2: {
    conceptTitle: "Eventos de Clique (addEventListener) e Estado",
    howItWorks:
      "Guarde o número atual em uma variável `let contador = 0;`. Use `botao.addEventListener(\"click\", () => { ... })` para somar 1 e atualizar o `textContent` na tela.",
    syntaxExample: `let total = 0;\nconst btn = document.querySelector("#somar");\nconst visor = document.querySelector("#visor");\nbtn.addEventListener("click", () => {\n  total++;\n  visor.textContent = total;\n});`,
    hints: [
      "Crie uma variável `let contador = 0;` fora da função de clique.",
      "Selecione o(s) botão(ões) e o elemento que exibe o número no HTML.",
      "Dentro do `addEventListener(\"click\", ...)`, atualize `contador` e escreva o novo valor no `textContent` do visor.",
    ],
    commonMistake: "Declarar `let contador = 0` dentro do `click` — assim ele sempre volta para 1!",
  },
  3: {
    conceptTitle: "Manipulando Classes CSS com classList",
    howItWorks:
      "`elemento.classList.toggle(\"ativo\")` adiciona a classe se ela não existir e remove se já existir. Também existem `.add()` e `.remove()`.",
    syntaxExample: `const caixa = document.querySelector(".caixa");\nbtn.addEventListener("click", () => {\n  caixa.classList.toggle("destaque");\n});`,
    hints: [
      "Defina uma classe visual no `style.css` (ex: `.destaque` com outra cor de fundo).",
      "Selecione o elemento e o botão no `script.js`.",
      "No clique do botão, chame `elemento.classList.toggle(\"destaque\")`.",
    ],
    commonMistake: "Colocar ponto no nome da classe dentro do `classList.toggle(\".destaque\")` — no `classList` vai só `\"destaque\"`, sem o ponto!",
  },
  4: {
    conceptTitle: "Dark Mode com classList e Variáveis CSS",
    howItWorks:
      "Defina cores claras no `:root` e sobrescreva essas mesmas variáveis em `body.dark { ... }`. No JavaScript, alterne a classe com `document.body.classList.toggle(\"dark\")`.",
    syntaxExample: `// CSS:\n:root { --bg: #fff; --fg: #111; }\nbody.dark { --bg: #0f172a; --fg: #f8fafc; }\n// JS:\nbtn.addEventListener("click", () => {\n  document.body.classList.toggle("dark");\n});`,
    hints: [
      "No CSS, use variáveis `--bg` e `--text` no `body` e redefina-as em `body.dark`.",
      "No JS, adicione um ouvinte `click` no botão de tema chamando `document.body.classList.toggle(\"dark\")`.",
      "Opcional: atualize o texto do botão conforme `document.body.classList.contains(\"dark\")`.",
    ],
    commonMistake: "Mudar só o fundo para escuro e esquecer de mudar a cor do texto para claro.",
  },
  5: {
    conceptTitle: "Lendo Inputs em Tempo Real (evento input)",
    howItWorks:
      "O evento `\"input\"` dispara a cada tecla digitada. Leia o que o usuário digitou usando `campo.value` e atualize o preview na tela.",
    syntaxExample: `const campo = document.querySelector("#nome");\nconst saida = document.querySelector("#preview");\ncampo.addEventListener("input", () => {\n  saida.textContent = campo.value || "Digite algo...";\n});`,
    hints: [
      "Selecione o `<input>` e o elemento onde o texto será espelhado.",
      "Escute o evento `\"input\"` (não `\"click\"`) no campo.",
      "Atribua `campo.value` ao `textContent` da saída.",
    ],
    commonMistake: "Tentar ler `campo.textContent` em um `<input>` — inputs sempre guardam o texto digitado em `.value`!",
  },
  6: {
    conceptTitle: "Alternando Visibilidade de Senha (input.type)",
    howItWorks:
      "Um campo de senha alterna entre `type = \"password\"` (bolinhas) e `type = \"text\"` (visível). No clique do botão, verifique `input.type === \"password\"` e troque.",
    syntaxExample: `btn.addEventListener("click", () => {\n  const oculta = senha.type === "password";\n  senha.type = oculta ? "text" : "password";\n  btn.textContent = oculta ? "Ocultar" : "Mostrar";\n});`,
    hints: [
      "Garanta que o `<input>` comece com `type=\"password\"` no HTML.",
      "No clique do botão, cheque se `senha.type === \"password\"`.",
      "Alterne para `\"text\"` (ou de volta para `\"password\"`) e atualize o rótulo do botão.",
    ],
    commonMistake: "Esquecer `type=\"button\"` no botão dentro de um `<form>`, fazendo o clique recarregar o formulário.",
  },
  7: {
    conceptTitle: "Validação de Formulário e preventDefault()",
    howItWorks:
      "Escute o evento `\"submit\"` no `<form>` e chame **`event.preventDefault()`** na primeira linha para impedir o recarregamento da página. Depois valide os valores com `.trim()` e mostre a mensagem de erro ou sucesso.",
    syntaxExample: `form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  if (!email.value.includes("@")) {\n    msg.textContent = "Digite um e-mail válido.";\n    return;\n  }\n  msg.textContent = "Enviado com sucesso!";\n});`,
    hints: [
      "Adicione `form.addEventListener(\"submit\", (event) => { event.preventDefault(); ... })`.",
      "Valide se os campos obrigatórios não estão vazios (`campo.value.trim() === \"\"`) e se o e-mail tem `@`.",
      "Exiba mensagens claras de erro ou sucesso em um elemento de feedback na tela.",
    ],
    commonMistake: "Esquecer `event.preventDefault()` — a página recarrega e some com sua mensagem de validação!",
  },
  8: {
    conceptTitle: "Criando Elementos Dinamicamente (createElement + appendChild)",
    howItWorks:
      "Para criar HTML via JS de forma segura: 1) `const li = document.createElement(\"li\")`, 2) `li.textContent = \"...\"`, 3) `lista.appendChild(li)`.",
    syntaxExample: `const li = document.createElement("li");\nli.textContent = "Novo item";\nlista.appendChild(li);`,
    hints: [
      "Selecione a lista (`<ul>`) e o botão/input no HTML.",
      "No clique, crie um `<li>` com `document.createElement(\"li\")` e defina seu `textContent`.",
      "Anexe na lista com `lista.appendChild(li)`.",
    ],
    commonMistake: "Criar o elemento com `createElement` e esquecer de anexá-lo ao DOM com `appendChild`.",
  },
  9: {
    conceptTitle: "Lista de Tarefas (To-Do) com Adicionar e Remover",
    howItWorks:
      "Ao adicionar uma tarefa, crie um `<li>` com o texto e um botão 'Remover' dentro dele. No clique do botão remover, chame `li.remove()`. Depois limpe o input (`input.value = \"\"`).",
    syntaxExample: `const li = document.createElement("li");\nconst btnDel = document.createElement("button");\nbtnDel.textContent = "Excluir";\nbtnDel.addEventListener("click", () => li.remove());\nli.append(texto, btnDel);\nlista.appendChild(li);`,
    hints: [
      "Ignore entradas vazias (`if (!texto) return;`).",
      "Crie o `<li>` com o texto da tarefa e um botão de excluir chamando `li.remove()`.",
      "Limpe o campo (`input.value = \"\"`) e devolva o foco com `input.focus()`.",
    ],
    commonMistake: "Permitir adicionar tarefas em branco quando o usuário clica sem digitar nada.",
  },
  10: {
    conceptTitle: "Filtro de Busca em Tempo Real na Lista",
    howItWorks:
      "No evento `\"input\"` da barra de busca, converta o termo para minúsculas (`.toLowerCase()`) e percorra cada `<li>`: se o texto incluir o termo, mostre; caso contrário, oculte (`item.hidden = !bate`).",
    syntaxExample: `busca.addEventListener("input", () => {\n  const termo = busca.value.toLowerCase();\n  itens.forEach((li) => {\n    li.hidden = !li.textContent.toLowerCase().includes(termo);\n  });\n});`,
    hints: [
      "Selecione o campo de busca e todos os itens da lista com `document.querySelectorAll(\"li\")`.",
      "Escute o evento `\"input\"` e normalize `termo = busca.value.trim().toLowerCase()`.",
      "Para cada item, oculte quando `!li.textContent.toLowerCase().includes(termo)`.",
    ],
    commonMistake: "Não converter ambos os lados para `.toLowerCase()`, fazendo buscar `\"java\"` não encontrar `\"Java\"`.",
  },
  11: {
    conceptTitle: "Modal Acessível (dialog ou overlay + Esc)",
    howItWorks:
      "A forma mais moderna é a tag nativa `<dialog>`: abra com `modal.showModal()` e feche com `modal.close()` (já fecha com a tecla `Esc` automaticamente!). Ou use um overlay com classe `.aberto` + ouvinte de `Escape`.",
    syntaxExample: `const modal = document.querySelector("#meu-modal");\nbtnAbrir.addEventListener("click", () => modal.showModal());\nbtnFechar.addEventListener("click", () => modal.close());`,
    hints: [
      "Use `<dialog id=\"modal\">` no HTML (ou um container overlay oculto por padrão).",
      "Conecte o botão de abrir (`showModal()`) e o botão interno de fechar (`close()`).",
      "Teste fechar também pela tecla `Escape`.",
    ],
    commonMistake: "Usar `modal.show()` em vez de `modal.showModal()` — só `showModal()` cria backdrop, trava o fundo e fecha com `Esc`.",
  },
  12: {
    conceptTitle: "Sistema de Abas (Tabs) com data-*",
    howItWorks:
      "Use um atributo `data-tab=\"1\"` em cada botão e `id=\"tab-1\"` em cada painel. Ao clicar em uma aba, remova `.ativo` de todas as abas/painéis e ative apenas a clicada.",
    syntaxExample: `botoes.forEach((btn) => {\n  btn.addEventListener("click", () => {\n    botoes.forEach((b) => b.classList.remove("ativo"));\n    paineis.forEach((p) => (p.hidden = true));\n    btn.classList.add("ativo");\n    document.querySelector(\`#\${btn.dataset.target}\`).hidden = false;\n  });\n});`,
    hints: [
      "Crie 3 botões de aba com `data-target` apontando para o `id` de 3 painéis (deixe os painéis 2 e 3 com `hidden`).",
      "No clique de qualquer aba, desative todas primeiro.",
      "Ative o botão clicado e remova `hidden` apenas do painel correspondente.",
    ],
    commonMistake: "Ativar a nova aba sem ocultar a aba anterior, fazendo dois painéis aparecerem empilhados.",
  },
  13: {
    conceptTitle: "Accordion (FAQ) Expansível",
    howItWorks:
      "Você pode usar os elementos nativos `<details><summary>Pergunta</summary><p>Resposta</p></details>` ou alternar `hidden` / classe `.aberto` ao clicar em cada pergunta.",
    syntaxExample: `<details>\n  <summary>Como funciona o curso?</summary>\n  <p>100% prático direto no navegador.</p>\n</details>`,
    hints: [
      "Crie 3 perguntas e respostas usando `<details>`/`<summary>` ou botões com painéis ocultos.",
      "Se fizer com JS, alterne `hidden` no painel seguinte (`btn.nextElementSibling`) e atualize `aria-expanded`.",
      "Estilize o cabeçalho com `cursor: pointer` e espaçamento confortável.",
    ],
    commonMistake: "No JS, esquecer de atualizar o estado visual (ex: ícone `+`/`-` ou `aria-expanded`) ao abrir e fechar.",
  },
  14: {
    conceptTitle: "Persistência no Navegador com localStorage",
    howItWorks:
      "`localStorage.setItem(\"chave\", valor)` salva uma string no navegador; `localStorage.getItem(\"chave\")` lê de volta quando a página recarrega. Para objetos/arrays, use `JSON.stringify` e `JSON.parse`.",
    syntaxExample: `// Salvar\nlocalStorage.setItem("nome_usuario", input.value);\n// Ler ao abrir a página\nconst salvo = localStorage.getItem("nome_usuario");\nif (salvo) saida.textContent = salvo;`,
    hints: [
      "Ao carregar o `script.js`, chame `localStorage.getItem(\"...\")` para restaurar o dado salvo anteriormente.",
      "Ao clicar em Salvar (ou digitar), chame `localStorage.setItem(\"...\")`.",
      "Teste digitar algo, salvar e recarregar para confirmar que o valor continuou lá.",
    ],
    commonMistake: "Tentar salvar um objeto/array sem `JSON.stringify()` — o navegador salva o texto `\"[object Object]\"`!",
  },
  15: {
    conceptTitle: "To-Do List com Estado em Array + localStorage",
    howItWorks:
      "Mantenha um array `let tarefas = JSON.parse(localStorage.getItem(\"tarefas\") || \"[]\")`. Sempre que adicionar ou remover, atualize o array, salve com `JSON.stringify(tarefas)` e chame uma função `renderizar()`.",
    syntaxExample: `function salvar() {\n  localStorage.setItem("tarefas", JSON.stringify(tarefas));\n}\nfunction renderizar() {\n  lista.innerHTML = "";\n  tarefas.forEach((t, i) => { /* cria li */ });\n}`,
    hints: [
      "Carregue o array inicial do `localStorage` com `JSON.parse(... || \"[]\")`.",
      "Crie uma função `renderizar()` que limpa a `<ul>` e desenha todas as tarefas do array.",
      "Chame `salvar()` e `renderizar()` tanto ao adicionar quanto ao remover uma tarefa.",
    ],
    commonMistake: "Esquecer de limpar a `<ul>` (`lista.innerHTML = \"\"`) antes de renderizar novamente, duplicando todas as tarefas na tela.",
  },
  16: {
    conceptTitle: "Temporizador / Cronômetro com setInterval",
    howItWorks:
      "`setInterval(fn, 1000)` executa uma função a cada 1 segundo e retorna um `id`. Guarde esse `id` em `let timerId = null` para poder pausar depois com `clearInterval(timerId)`.",
    syntaxExample: `let segundos = 0, timerId = null;\nbtnIniciar.addEventListener("click", () => {\n  if (timerId) return;\n  timerId = setInterval(() => {\n    segundos++;\n    visor.textContent = segundos + "s";\n  }, 1000);\n});`,
    hints: [
      "Guarde `let segundos = 0;` e `let timerId = null;`.",
      "No botão Iniciar, proteja com `if (timerId !== null) return;` antes de chamar `setInterval`.",
      "No Pausar, chame `clearInterval(timerId); timerId = null;`. No Zerar, faça o mesmo e volte `segundos = 0`.",
    ],
    commonMistake: "Não checar `if (timerId) return;` — clicar 3 vezes em Iniciar cria 3 timers simultâneos e o relógio corre 3x mais rápido!",
  },
  17: {
    conceptTitle: "Fetch API com async/await (ViaCEP)",
    howItWorks:
      "Use `async` na função do evento para poder usar `await`: `const res = await fetch(\`https://viacep.com.br/ws/\${cep}/json/\`)` e depois `const dados = await res.json()`. Os campos retornados são `dados.logradouro`, `dados.bairro`, `dados.localidade` e `dados.uf`.",
    syntaxExample: `async function buscarCep(cep) {\n  const limpo = cep.replace(/\\D/g, "");\n  const res = await fetch(\`https://viacep.com.br/ws/\${limpo}/json/\`);\n  const dados = await res.json();\n  if (dados.erro) return alert("CEP não encontrado");\n  rua.value = dados.logradouro;\n}`,
    hints: [
      "Limpe o CEP com `cep.replace(/\\D/g, \"\")` e verifique se tem 8 dígitos antes de chamar a API.",
      "Faça `const res = await fetch(\`https://viacep.com.br/ws/\${cep}/json/\`)` e `const dados = await res.json()`.",
      "Cheque `if (dados.erro)` e preencha rua (`logradouro`), bairro (`bairro`) e cidade (`localidade`).",
    ],
    commonMistake: "Esquecer o `await` antes de `res.json()` (retorna uma `Promise` em vez dos dados) ou esquecer `async` na função.",
  },
  18: {
    conceptTitle: "Renderizando Lista Remota com Fetch API",
    howItWorks:
      "Busque a lista JSON (ex: `https://jsonplaceholder.typicode.com/users`), converta com `await res.json()` e percorra o array criando um `<li>` ou card para cada usuário.",
    syntaxExample: `const res = await fetch("https://jsonplaceholder.typicode.com/users");\nconst usuarios = await res.json();\nusuarios.forEach((u) => {\n  const li = document.createElement("li");\n  li.textContent = \`\${u.name} (\${u.email})\`;\n  lista.appendChild(li);\n});`,
    hints: [
      "Crie uma função `async function carregarUsuarios()` e chame-a ao carregar ou ao clicar no botão.",
      "Use `fetch` + `await res.json()` para obter o array de usuários.",
      "Percorra o array com `.forEach(...)` criando e inserindo cada item no DOM.",
    ],
    commonMistake: "Tentar usar `usuarios.forEach` antes do `await res.json()` terminar.",
  },
  19: {
    conceptTitle: "Estados de Loading e Tratamento de Erros (try/catch/finally)",
    howItWorks:
      "Envolva o `fetch` em `try { ... } catch (erro) { ... } finally { ... }`. Mostre 'Carregando...' antes do `fetch`, verifique `if (!res.ok) throw new Error(...)`, trate falhas no `catch` e esconda o loading no `finally`.",
    syntaxExample: `status.textContent = "Carregando...";\ntry {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error("Falha HTTP " + res.status);\n  const dados = await res.json();\n} catch (err) {\n  status.textContent = "Erro: " + err.message;\n} finally {\n  btn.disabled = false;\n}`,
    hints: [
      "Antes do `try`, exiba uma mensagem de carregamento e desabilite o botão se houver.",
      "Dentro do `try`, cheque `if (!res.ok) throw new Error(...)` pois o `fetch` só cai no `catch` em falha de rede (não em 404/500!).",
      "No `catch`, exiba uma mensagem amigável de erro; no `finally`, finalize o estado de loading.",
    ],
    commonMistake: "Achar que erro 404 cai sozinho no `catch` do `fetch` — você precisa checar `if (!res.ok) throw new Error(...)`!",
  },
  20: {
    conceptTitle: "Calculadora de IMC (Fórmula + Classificação)",
    howItWorks:
      "Leia `peso` e `altura` convertendo com `parseFloat(...)`, calcule `imc = peso / (altura * altura)` e classifique com `if / else if` (Abaixo de 18.5, Normal até 24.9, Sobrepeso até 29.9, Obesidade >= 30).",
    syntaxExample: `const peso = parseFloat(pesoInput.value);\nconst altura = parseFloat(alturaInput.value);\nconst imc = peso / (altura * altura);\nresultado.textContent = \`IMC: \${imc.toFixed(1)}\`;`,
    hints: [
      "Converta `peso.value` e `altura.value` com `parseFloat` e valide se ambos são maiores que 0.",
      "Calcule `const imc = peso / (altura * altura)` e formate com `.toFixed(1)`.",
      "Use `if / else if / else` para exibir também a classificação do IMC.",
    ],
    commonMistake: "Esquecer de converter `input.value` para número ou digitar altura em centímetros (`175`) em vez de metros (`1.75`).",
  },
  21: {
    conceptTitle: "Conversor de Moedas e Intl.NumberFormat",
    howItWorks:
      "Guarde um objeto com as taxas de câmbio (ex: `{ USD: 5.5, EUR: 6.0 }`), multiplique ou divida o valor digitado pela taxa selecionada e formate com `Intl.NumberFormat`.",
    syntaxExample: `const formatado = new Intl.NumberFormat("pt-BR", {\n  style: "currency",\n  currency: "USD",\n}).format(valorConvertido);`,
    hints: [
      "Crie um objeto `taxas` com as cotações das moedas disponíveis no `<select>`.",
      "Leia o valor numérico do input e a moeda escolhida em `select.value`.",
      "Calcule a conversão e exiba formatado com `Intl.NumberFormat` ou `.toFixed(2)`.",
    ],
    commonMistake: "Não tratar `isNaN(valor)` quando o campo está vazio, exibindo `NaN` na tela.",
  },
  22: {
    conceptTitle: "Carrossel com Índice Circular (%)",
    howItWorks:
      "Guarde a lista de imagens/slides em um array e o índice atual em `let atual = 0`. Para avançar em ciclo infinito use `atual = (atual + 1) % slides.length`; para voltar use `(atual - 1 + slides.length) % slides.length`.",
    syntaxExample: `atual = (atual + 1) % slides.length;\nimg.src = slides[atual].url;\nlegenda.textContent = slides[atual].titulo;`,
    hints: [
      "Defina um array `slides` com URLs/títulos e `let atual = 0;`.",
      "Crie uma função `mostrarSlide()` que atualiza o elemento na tela com `slides[atual]`.",
      "Nos botões Anterior/Próximo, atualize `atual` com aritmética circular e chame `mostrarSlide()`.",
    ],
    commonMistake: "Deixar `atual` ficar negativo (`-1`) ao clicar em Anterior no primeiro slide.",
  },
  23: {
    conceptTitle: "Notificações Toast com setTimeout",
    howItWorks:
      "Crie dinamicamente uma `<div>` dentro de um container fixo no canto da tela (`position: fixed`), adicione o texto e agende a remoção automática com `setTimeout(() => toast.remove(), 3000)`.",
    syntaxExample: `function mostrarToast(texto) {\n  const el = document.createElement("div");\n  el.className = "toast";\n  el.textContent = texto;\n  container.appendChild(el);\n  setTimeout(() => el.remove(), 3000);\n}`,
    hints: [
      "Crie um container `#toast-container` no canto inferior ou superior direito com `position: fixed`.",
      "Na função `mostrarToast(msg)`, crie o elemento, adicione a classe de estilo e anexe ao container.",
      "Use `setTimeout(() => el.remove(), 3000)` para desaparecer automaticamente.",
    ],
    commonMistake: "Reutilizar sempre o mesmo elemento em vez de criar um novo, impedindo múltiplos toasts empilhados.",
  },
  24: {
    conceptTitle: "Carrinho de Compras (Estado + Recálculo Total)",
    howItWorks:
      "Mantenha um array `carrinho = []` de itens `{ id, nome, preco, qtd }`. Ao adicionar um produto que já existe, apenas aumente `item.qtd++`. Calcule o total com `carrinho.reduce((acc, i) => acc + i.preco * i.qtd, 0)`.",
    syntaxExample: `const total = carrinho.reduce((acc, item) => acc + item.preco * item.qtd, 0);\ntotalEl.textContent = \`Total: R$ \${total.toFixed(2)}\`;`,
    hints: [
      "Defina um catálogo pequeno de produtos com botão 'Adicionar' para cada um.",
      "Ao adicionar, procure se o produto já está no `carrinho` (`find`); se estiver, incremente `qtd`, senão dê `push`.",
      "Crie `renderizarCarrinho()` para listar os itens, botões de remover e o valor total recalculado com `reduce`.",
    ],
    commonMistake: "Somar só `item.preco` esquecendo de multiplicar por `item.qtd`.",
  },
  25: {
    conceptTitle: "Projeto Final: Dashboard CRUD Completo",
    howItWorks:
      "Organize seu estado em um array de registros salvo no `localStorage` e 4 operações: **Create** (`push`), **Read** (`renderizar`), **Update** (carregar no formulário com `editandoId` e atualizar) e **Delete** (`filter` removendo pelo `id`).",
    syntaxExample: `let itens = JSON.parse(localStorage.getItem("crud") || "[]");\nlet editandoId = null;\n// Salvar ou atualizar:\nif (editandoId) {\n  itens = itens.map((i) => (i.id === editandoId ? { ...i, nome } : i));\n} else {\n  itens.push({ id: Date.now(), nome });\n}`,
    hints: [
      "Comece construindo o fluxo básico: formulário que adiciona um item no array, salva no `localStorage` e renderiza na tabela/lista.",
      "Adicione o botão Excluir (`itens = itens.filter(i => i.id !== id)`) e um campo de busca filtrando antes de renderizar.",
      "Por último, implemente Editar guardando `editandoId` ao clicar em Editar e preenchendo os inputs do formulário.",
    ],
    commonMistake: "Tentar fazer criar, editar, excluir, filtrar e gráficos tudo de uma vez — implemente e teste uma operação de cada vez!",
  },
};

export function getExerciseGuide(
  trackSlug: TrackSlug,
  exerciseNumber: number
): ExerciseGuide | null {
  if (trackSlug === "java") return buildJavaGuide(exerciseNumber);
  if (trackSlug === "js") return buildJsGuide(exerciseNumber);
  if (trackSlug === "html-css") return HTML_CSS_GUIDES[exerciseNumber] ?? null;
  if (trackSlug === "web") return WEB_GUIDES[exerciseNumber] ?? null;
  return buildSpecializedGuide(trackSlug, exerciseNumber);
}
