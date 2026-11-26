# Formação JavaScript (Node.js) — Do Zero à Engenharia Moderna

Trilha prática e progressiva em **JavaScript moderno (Node.js)** com **84 exercícios** distribuídos em **8 módulos**, cobrindo desde os 7 tipos primitivos, coerção e armadilhas clássicas da linguagem (*Caça-Bugs*) até Orientação a Objetos com os 4 pilares, estruturas de dados (`Array`, `Set`, `Map`), tratamento de exceções, `Intl`, Event Loop, `Promises`, `async/await` e arquitetura funcional/transacional.

## 📁 Estrutura do Projeto

- **`src/exercicios/`**: 84 exercícios autocontidos (`ex01` a `ex84`), prontos para execução direta com Node.js sem pacotes externos:
  - `README.md`: objetivo, conceito didático com exemplo, passo a passo, dica prática e resultado exato esperado.
  - `exercicioXX.js`: arquivo inicial com contexto, `// TODO:` ou desafio *Caça-Bug* para resolver.
  - `resolucao/`: pasta reservada para a resolução do aluno.
- **`src/model/`**: entidades auxiliares de apoio da trilha.
- **`src/index.js`**: ponto de entrada rápido para experimentação livre.

## 🚀 Como Executar

Dentro da pasta `formacaoJs`, execute qualquer exercício diretamente com o Node.js:

```bash
node src/exercicios/ex01/exercicio01.js
node src/exercicios/ex49/exercicio49.js
node src/exercicios/ex84/exercicio84.js
```

Para validar apenas a sintaxe de um arquivo sem executá-lo:

```bash
node --check src/exercicios/ex49/exercicio49.js
```

---

## 📚 Mapa Completo dos 8 Módulos (84 Exercícios)

### Módulo 1 — Fundamentos, Variáveis & Os 7 Tipos Primitivos (`ex01`–`ex12`)
- **`ex01`**: Primeiro Contato, `console.log` e Anatomia de Instruções
- **`ex02`**: `const` vs `let` — Reatribuição Segura (e Por Que Aposentar o `var`)
- **`ex03`**: Tipo `number` — Inteiros, Decimais e Separador Numérico (`1_000_000`)
- **`ex04`**: Números Gigantes com `BigInt` (`9007199254740991n` e `MAX_SAFE_INTEGER`)
- **`ex05`**: Tipo `string` — Aspas, Escape e *Template Literals* (`` `${}` ``)
- **`ex06`**: Tipo `boolean` e Lógica Verdadeiro/Falso
- **`ex07`**: `undefined` vs `null` — Ausência Não Inicializada vs Vazio Intencional
- **`ex08`**: Conhecendo `Symbol` — Identificadores Únicos Imutáveis
- **`ex09`**: Operadores Aritméticos (`+`, `-`, `*`, `/`, `%`, `**`) e Precedência
- **`ex10`**: Atribuição Composta, Incremento e `Math` (`trunc`, `round`, `floor`, `ceil`)
- **`ex11`**: Métodos Essenciais de `string` (`trim`, `toUpperCase`, `includes`, `slice`, `replaceAll`)
- **`ex12`**: Conversão Explícita Segura (`Number()`, `parseInt(x, 10)`, `parseFloat()`, `String()`)

### Módulo 2 — `typeof`, Coerção, Memória, Escopo & Pegadinhas (`ex13`–`ex22`)
- **`ex13`**: Inspecionando com `typeof` e a Pegadinha Histórica `typeof null === "object"`
- **`ex14`**: Pegadinha #1 (Caça-Bug) — Auto-Boxing vs `new Boolean(false)` Objeto Wrapper *Truthy*!
- **`ex15`**: Pegadinha #2 (Caça-Bug) — Coerção Implícita (`"10" + 5` vs `"10" - 5`)
- **`ex16`**: Igualdade Solta (`==`) vs Igualdade Estrita (`===`) e `Object.is`
- **`ex17`**: Valores *Truthy* vs *Falsy* (Por Que `[]` e `{}` São *Truthy*!)
- **`ex18`**: Pegadinha #3 (Caça-Bug) — O Mistério de `NaN !== NaN` (`isNaN` vs `Number.isNaN`)
- **`ex19`**: Pegadinha #4 (Caça-Bug) — Ponto Flutuante (`0.1 + 0.2`) e Cálculo em Centavos
- **`ex20`**: Memória — Cópia por Valor (Primitivos) vs Cópia por Referência (Objetos)
- **`ex21`**: Escopo de Bloco e *Temporal Dead Zone* (Hoisting de `var` vs `let`/`const`)
- **`ex22`**: Desafio Caça-Bugs — Auditando um Checkout Cheio de Coerções Silenciosas

### Módulo 3 — Condicionais, Curto-Circuito & Operadores Modernos (`ex23`–`ex32`)
- **`ex23`**: Operadores Relacionais e Limites de Borda (`>=` vs `>`)
- **`ex24`**: Decisão Simples com `if / else`
- **`ex25`**: Cadeias `if / else if / else` Bem Ordenadas
- **`ex26`**: Operadores Lógicos (`&&`, `||`, `!`) em Regras Compostas
- **`ex27`**: Pegadinha #5 (Caça-Bug) — Curto-Circuito e o `||` Sobrescrevendo `0` ou `""`
- **`ex28`**: *Nullish Coalescing* (`??`) — Fallback Apenas para `null` e `undefined`
- **`ex29`**: *Optional Chaining* (`?.`) — Navegando Propriedades Aninhadas Sem Quebrar
- **`ex30`**: Operador Ternário Limpo vs Ternário Aninhado Ilegível
- **`ex31`**: `switch / case` Estrito e Prevenção de *Fall-Through*
- **`ex32`**: Desafio de Condicionais — Validador de Frete, Cupom e Elegibilidade

### Módulo 4 — Funções, Closures, Objetos & Os 4 Pilares de POO (`ex33`–`ex48`)
- **`ex33`**: Funções Declarativas, Parâmetros Padrão e `return` (`undefined` Implícito)
- **`ex34`**: Expressões de Função vs *Arrow Functions* (`=>`) e Retorno Conciso
- **`ex35`**: Parâmetros *Rest* (`...args`) e Funções de Ordem Superior (Callbacks)
- **`ex36`**: Escopo Léxico e *Closures* (Funções com Memória Privada)
- **`ex37`**: Objetos Literais, Shorthand, Propriedades Computadas e Métodos
- **`ex38`**: Pegadinha #6 (Caça-Bug) — O Contexto `this` em Objetos (Método Tradicional vs Arrow Function)
- **`ex39`**: Criando Sua Primeira `class` Moderna e `constructor` (`Produto`)
- **`ex40`**: Pilar 1 (Abstração) — Modelando uma `ContaBancaria` Coesa
- **`ex41`**: Pilar 2 (Encapsulamento I) — Campos Privados Reais com `#saldo`
- **`ex42`**: Pilar 2 (Encapsulamento II) — `get` / `set` com Validação de Invariantes
- **`ex43`**: Métodos e Propriedades `static` (Utilitários e Fábricas da Classe)
- **`ex44`**: Composição de Objetos ("Tem-Um": `Pedido`, `Cliente` e `Item`)
- **`ex45`**: Pilar 3 (Herança) — `extends` e `super()` (`Funcionario` e `LiderTecnico`)
- **`ex46`**: Pilar 4 (Polimorfismo) — Sobrescrita de Métodos (`processarPagamento`)
- **`ex47`**: Polimorfismo Dinâmico e *Duck Typing* em JavaScript
- **`ex48`**: Desafio POO — Sistema de Assinaturas e Cobrança com os 4 Pilares

### Módulo 5 — Laços de Repetição (`ex49`–`ex58`)
- **`ex49`**: Laço `for` Clássico — Progressivo, Regressivo e Passo Customizado
- **`ex50`**: Contadores e Acumuladores Numéricos
- **`ex51`**: Séries Calculadas (Tabuada e Projeção de Rendimento)
- **`ex52`**: Laços `while` e `do / while`
- **`ex53`**: Controle com `break` e `continue`
- **`ex54`**: Pegadinha #7 (Caça-Bug) — `for...of` (Valores) vs `for...in` (Chaves) em Arrays
- **`ex55`**: Iterando Objetos com `Object.keys`, `Object.values` e `Object.entries`
- **`ex56`**: Laços Aninhados e Grade de Combinações
- **`ex57`**: Laços + Classes — Simulando Rodadas e Eventos de Domínio
- **`ex58`**: Desafio de Laços — Conciliador de Parcelas e Inadimplência

### Módulo 6 — Estruturas de Dados: Arrays, Set & Map (`ex59`–`ex72`)
- **`ex59`**: Arrays — Índices, `.at(-1)`, `push`/`pop` e `shift`/`unshift`
- **`ex60`**: Pegadinha #8 (Caça-Bug) — `slice` (Imutável) vs `splice` (Mutável)
- **`ex61`**: Atualização Imutável com *Spread* (`[...arr]`, `{ ...obj }`) e `structuredClone`
- **`ex62`**: Transformando e Filtrando com `.map()` e `.filter()`
- **`ex63`**: Buscando e Validando com `.find()`, `.includes()`, `.some()` e `.every()`
- **`ex64`**: Consolidando Dados com `.reduce()` (Somas, Totais e Mapas)
- **`ex65`**: Pegadinha #9 (Caça-Bug) — `[10, 2, 1].sort()` Lexicográfico vs `(a, b) => a - b` e `.toSorted()`
- **`ex66`**: *Destructuring* de Arrays e Objetos com Valores Padrão e Renomeação
- **`ex67`**: Conjuntos Únicos com `Set` (Deduplicação, União e Interseção)
- **`ex68`**: Dicionários com `Map` vs Objeto Literal (Chaves Dinâmicas e Contagem)
- **`ex69`**: Agrupamento Moderno com `Object.groupBy` / `Map.groupBy`
- **`ex70`**: Pilha (LIFO) e Fila (FIFO) na Prática (Histórico Undo/Redo)
- **`ex71`**: Encadeamento Declarativo (*Method Chaining*) em Coleções de Objetos
- **`ex72`**: Desafio de Estruturas de Dados — Motor de Busca, Ranking e Relatório

### Módulo 7 — Erros, JSON & Utilitários Nativos (`ex73`–`ex77`)
- **`ex73`**: Tratamento de Exceções com `try / catch / finally`
- **`ex74`**: Criando Classes de Erro de Domínio (`class ValidacaoError extends Error`)
- **`ex75`**: Serialização `JSON.stringify` / `JSON.parse` Seguro com Fallback
- **`ex76`**: Imutabilidade Defensiva com `Object.freeze`
- **`ex77`**: Formatação Profissional de Moeda e Datas com `Intl`

### Módulo 8 — Assincronicidade, Promises & Projetos (`ex78`–`ex84`)
- **`ex78`**: Ordem do Event Loop — Síncrono vs Microtasks (`Promise`) vs Timers
- **`ex79`**: Criando e Encadeando `Promise` (`resolve`, `reject`, `.then`, `.catch`)
- **`ex80`**: `async / await` Limpo com Tratamento de Falhas (`try/catch`)
- **`ex81`**: Concorrência com `Promise.all` e `Promise.allSettled`
- **`ex82`**: Composição e Pipeline Funcional (`pipe` e *Currying*)
- **`ex83`**: Estrutura Avançada — Implementando um Cache LRU com `Map`
- **`ex84`**: Desafio Final Node.js — Mini-Motor de Pedidos, Estoque e Auditoria
