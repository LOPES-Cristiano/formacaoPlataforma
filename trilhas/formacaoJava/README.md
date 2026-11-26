# Formação Java 25 — Do Zero ao Domínio Profissional

Trilha prática e progressiva em **Java 25 LTS (Maven)** com **90 exercícios autocontidos (`ex01` a `ex90`)**, desenhada para levar o aluno desde variáveis e tipos primitivos até Orientação a Objetos, Estruturas de Dados, Tratamento de Exceções, API Moderna de Datas, *Streams*, *Records*, *Pattern Matching* e Projetos Integradores reais.

---

## 📁 Estrutura do Projeto

- **`pom.xml`**: Configuração Maven apontando para **Java 25** (`maven.compiler.source` e `maven.compiler.target` = `25`).
- **`src/main/java/formacao/exercicios/ex01` … `ex90`**: Os **90 exercícios práticos**, totalmente independentes e autocontidos:
  - `README.md`: Explicação conceitual (*Aprenda antes de codar*), objetivo, passo a passo, dica prática e saída exata esperada.
  - `ExercicioXX.java`: Código base compilável com `// TODO:` guiados (ou cenário montado nos desafios *Pegadinha / Caça-Bug*).
  - `resolucao/`: Pasta dedicada para o aluno organizar suas resoluções pessoais ou variações de estudo.
- **`src/main/java/formacao/model/`** e **`src/main/java/formacao/Main.java`**: Classes de apoio e área livre para testes rápidos na IDE.

---

## 🗺️ Os 8 Módulos da Trilha (90 Exercícios)

### Módulo 1 — Tipos Primitivos, Operadores, Casting & `String` (`ex01`–`ex14`)
Fundamentos da linguagem Java e modelo de execução: declaração de variáveis, os 8 tipos primitivos (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`), operadores aritméticos, divisão inteira vs. divisão real, operador módulo (`%`), *casting* implícito e explícito, formatação padronizada com `printf` (`Locale.US`) e manipulação essencial de `String`.

### Módulo 2 — Wrappers, Autoboxing, Memória & Pegadinhas Clássicas (`ex15`–`ex24`)
Ponte entre tipos primitivos e o mundo de objetos: classes *Wrapper* (`Integer`, `Double`, `Long`, `Boolean`, `Character`), conversões seguras (`parseInt`, `valueOf`), *Autoboxing* e *Unboxing*, diferença entre *Stack* e *Heap*, imutabilidade de `String`, *String Pool*, *Integer Cache* (`-128` a `127`) e sessões **Pegadinha (Caça-Bug)** sobre `==` vs `.equals()`, `NullPointerException` em *unboxing* e precisão de ponto flutuante.

### Módulo 3 — Estruturas Condicionais & Decisão Moderna (`ex25`–`ex34`)
Controle de fluxo decisório completo: `if`, `else if` e `else`, operadores relacionais e lógicos (`&&`, `||`, `!`), avaliação em curto-circuito (*short-circuit*), cláusulas de guarda (*early return*), operador ternário, `switch` clássico e *Switch Expressions* modernas (`->` e `yield`), além de caça-bugs de precedência lógica e *fall-through*.

### Módulo 4 — Métodos, Classes & Os 4 Pilares de POO (`ex35`–`ex50`)
Modelagem orientada a objetos sólida e autocontida: métodos estáticos e de instância, assinatura e sobrecarga (*overloading*), classes, atributos, construtores, palavra-chave `this`, **Abstração**, **Encapsulamento** (`private` e invariantes de negócio), **Herança** (`extends`, `super`), **Polimorfismo** (`@Override`, classes `abstract` e contratos com `interface`), `toString()`, `equals()` e `hashCode()`.

---

### Módulo 5 — Laços de Repetição (`ex51`–`ex60`)
- **`ex51`**: Laço `for` Clássico — Contagens Progressivas e Regressivas
- **`ex52`**: Padrão Contador e Acumulador (Soma, Média e Filtragem)
- **`ex53`**: Gerando Tabelas e Séries (Tabuada e Juros Compostos)
- **`ex54`**: Laços Guiados por Condição (`while` vs `do / while`)
- **`ex55`**: Controle de Fluxo Interno com `break` e `continue`
- **`ex56`**: Pegadinha #10 (Caça-Bug) — Erro *Off-by-One* (`<` vs `<=`) e `String` em Loop vs `StringBuilder`
- **`ex57`**: Laços Aninhados — Coordenadas, Matrizes Visuais e Combinações
- **`ex58`**: Algoritmos Clássicos — Fatorial, Número Primo e Fibonacci
- **`ex59`**: Laços + Objetos — Simulando Turnos e Parcelas de Objetos
- **`ex60`**: Desafio de Laços — Simulador de Financiamento e Extrato Mensal

### Módulo 6 — Estruturas de Dados: Arrays, Listas, Set & Map (`ex61`–`ex74`)
- **`ex61`**: Array Fixo (`int[]`, Índices `0..length-1`) e `for-each`
- **`ex62`**: Algoritmos em Array — Soma, Maior, Menor e Inversão
- **`ex63`**: Pegadinha #11 (Caça-Bug) — `ArrayIndexOutOfBoundsException` e `Arrays.toString()`
- **`ex64`**: Matrizes Bidimensionais (`int[][]`) e Soma de Linhas/Diagonal
- **`ex65`**: `ArrayList<T>` e Generics — Por Que Usamos `List<Integer>` e Nunca `List<int>`
- **`ex66`**: Pegadinha #12 (Caça-Bug) — `new ArrayList<>()` Mutável vs `List.of()` Imutável (`UnsupportedOperationException`)
- **`ex67`**: Pegadinha #13 (Caça-Bug) — `ConcurrentModificationException` no `for-each` vs `removeIf`
- **`ex68`**: Coleções de Objetos (`List<Produto>`) — Cadastro, Busca e Filtro
- **`ex69`**: Ordenando Objetos com `Comparator.comparing` e `.thenComparing`
- **`ex70`**: Conjuntos sem Duplicatas (`HashSet` e `LinkedHashSet`)
- **`ex71`**: Dicionários Chave-Valor com `HashMap` (`put`, `getOrDefault` e Frequência)
- **`ex72`**: Agrupando Objetos em `Map<String, List<Produto>>`
- **`ex73`**: Filas (FIFO) e Pilhas (LIFO) com `ArrayDeque`
- **`ex74`**: Desafio de Estruturas de Dados — Catálogo Indexado de Alta Performance

### Módulo 7 — Exceções, Enums & Datas (`ex75`–`ex80`)
- **`ex75`**: Tratamento Seguro de Erros com `try / catch / finally`
- **`ex76`**: Lançando Validações e Criando Exceções de Domínio Customizadas
- **`ex77`**: `enum` Rico com Atributos e Métodos (`StatusPedido`)
- **`ex78`**: API Moderna de Datas (`LocalDate`, `Period`, `ChronoUnit` e `DateTimeFormatter`)
- **`ex79`**: *Text Blocks* (`"""`) e Limpeza Estruturada de Textos
- **`ex80`**: Desafio de Robustez — Sistema de Agendamento com Datas, Enums e Exceções

### Módulo 8 — Java 25 Moderno, Streams & Projetos Integradores (`ex81`–`ex90`)
- **`ex81`**: Java `record` e Construtor Compacto com Validação
- **`ex82`**: Lambdas e Interfaces Funcionais (`Predicate`, `Function`, `Consumer`)
- **`ex83`**: Streams API I — `filter`, `map`, `sorted` e `toList()`
- **`ex84`**: Streams API II — Reduções, Estatísticas e `Collectors.groupingBy`
- **`ex85`**: `Optional<T>` na Prática — Adeus ao `null` Espalhado
- **`ex86`**: `sealed interface` + `record` + *Switch Pattern Matching* (Java 25)
- **`ex87`**: Projeto Integrador 1 — Validador Real de CPF (Dígitos Verificadores)
- **`ex88`**: Projeto Integrador 2 — Carrinho de Compras Polimórfico com `BigDecimal`
- **`ex89`**: Projeto Integrador 3 — Motor de Conciliação Financeira
- **`ex90`**: Desafio Final Java 25 — Mini-ERP Comercial Completo

---

## 🚀 Como Estudar e Executar

1. **Pela IDE (IntelliJ IDEA, VS Code ou Eclipse)**:
   - Importe a pasta `formacaoJava` como um projeto **Maven** com **JDK 25**.
   - Leia atentamente o `README.md` da pasta `exXX` antes de programar.
   - Abra `ExercicioXX.java`, implemente os `// TODO:`, clique em **Run** no método `main` e compare a saída no console com a seção `✅ Resultado esperado`.
2. **Pelo Terminal (`javac` / `java` no JDK 25)**:
   ```bash
   javac -encoding UTF-8 --release 25 -d target/classes src/main/java/formacao/exercicios/ex51/Exercicio51.java
   java -cp target/classes formacao.exercicios.ex51.Exercicio51
   ```
