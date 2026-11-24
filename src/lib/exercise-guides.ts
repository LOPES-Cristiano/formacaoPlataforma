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

type Lang = "java" | "js";

function buildLogicGuide(lang: Lang, num: number): ExerciseGuide | null {
  const isJava = lang === "java";
  const print = isJava ? "System.out.println(...)" : "console.log(...)";

  switch (num) {
    case 1:
      return {
        conceptTitle: isJava ? "Declaração de Variáveis e Tipos Primitivos" : "Variáveis com const e let",
        howItWorks: isJava
          ? "Em Java, toda variável precisa informar o tipo antes do nome: `String` para texto (com aspas duplas), `int` para números inteiros, `double` para decimais (com ponto) e `boolean` para `true`/`false`."
          : "Em JavaScript, use `const` para valores que não vão mudar e `let` para valores que podem ser atualizados. Textos vão entre aspas, números sem aspas e booleanos são `true` ou `false`.",
        syntaxExample: isJava
          ? `String cidade = "Curitiba";\nint populacao = 1900000;\ndouble temperatura = 18.5;\nboolean capital = true;\nSystem.out.println("Cidade: " + cidade);`
          : `const cidade = "Curitiba";\nconst temperatura = 18.5;\nconst capital = true;\nconsole.log("Cidade: " + cidade);`,
        hints: [
          isJava
            ? "Comece declarando as 4 variáveis dentro do `main`: `String nome`, `int idade`, `double altura` e `boolean gostaDeProgramar`."
            : "Declare 4 variáveis com `const`: `nome`, `idade`, `altura` e `gostaDeProgramar`.",
          `Use \`${print}\` uma vez para cada linha, juntando o rótulo em texto com o valor da variável usando \`+\` (ex: \`"Nome: " + nome\`).`,
          isJava
            ? "Lembre-se de usar ponto (`.`) na altura (`1.75`, nunca vírgula) e terminar cada instrução com `;`."
            : "No JavaScript, use ponto em decimais (`1.75`) e confira se os rótulos (`Nome:`, `Idade:`, `Altura:`, `Gosta de programar?`) batem com o exemplo.",
        ],
        commonMistake: isJava
          ? "Usar vírgula em número decimal (`1,75`) ou esquecer que `String` começa com S maiúsculo."
          : "Colocar `true` entre aspas (`\"true\"`) transforma o booleano em texto (string).",
      };

    case 2:
      if (isJava) {
        return {
          conceptTitle: "Concatenação (+) e Formatação com printf",
          howItWorks:
            "Use `+` no `System.out.println` para juntar texto com variáveis. Quando quiser controlar exatamente quantas casas decimais aparecem (como preços em reais), use `System.out.printf(\"R$ %.2f%n\", valor)`.",
          syntaxExample: `String item = "Caneta";\nint qtd = 5;\ndouble preco = 3.5;\nSystem.out.println("Item: " + item + " (" + qtd + " un.)");\nSystem.out.printf("Preço: R$ %.2f%n", preco);`,
          hints: [
            "Declare as 3 variáveis no início do `main`: `String produto`, `int quantidade` e `double preco`.",
            "Monte a primeira linha usando `System.out.println(\"Produto: \" + produto + \" (\" + quantidade + \" un.)\");`.",
            "Na segunda linha, use `System.out.printf(\"Preço: R$ %.2f%n\", preco);` — o `%n` pula uma linha no final.",
          ],
          commonMistake:
            "Usar `println` no lugar de `printf` quando quer formatar `%.2f`, ou esquecer o `%n` no final do `printf`.",
        };
      }
      return {
        conceptTitle: "Objetos Literais e Propriedades",
        howItWorks:
          "Um objeto literal agrupa pares `chave: valor` dentro de chaves `{}`. Para ler um dado do objeto, use `objeto.propriedade`.",
        syntaxExample: `const produto = { nome: "Caderno", preco: 19.9 };\nconsole.log(produto.nome, produto.preco);`,
        hints: [
          "Crie dois objetos com `{ ... }`: um `pessoa` (ex: `nome`, `idade`) e um `carro` (ex: `marca`, `modelo`, `ano`).",
          "Acesse cada propriedade com ponto (ex: `pessoa.nome`, `carro.modelo`) e imprima os dados no console.",
          "Confira se os nomes dos campos/métodos batem exatamente com o que foi pedido no enunciado.",
        ],
        commonMistake: "Esquecer a vírgula entre uma propriedade e outra dentro de `{ ... }`.",
      };

    case 3:
      return {
        conceptTitle: "Operadores Aritméticos (+, -, *, /)",
        howItWorks:
          "Você pode somar (`+`), subtrair (`-`), multiplicar (`*`) e dividir (`/`) variáveis numéricas e guardar o resultado em novas variáveis antes de imprimir.",
        syntaxExample: isJava
          ? `int x = 10, y = 4;\nint soma = x + y;\ndouble divisao = (double) x / y;\nSystem.out.println("Soma: " + soma);`
          : `const x = 10, y = 4;\nconsole.log("Soma:", x + y);\nconsole.log("Divisão:", x / y);`,
        hints: [
          "Declare as duas variáveis numéricas indicadas no enunciado.",
          "Calcule cada operação (soma, subtração, multiplicação e divisão) guardando em variáveis ou direto no console.",
          isJava
            ? "Se a divisão precisar de casas decimais e os números forem `int`, converta um deles com `(double) a / b`."
            : "Para limitar casas decimais se necessário, você pode usar `.toFixed(2)`.",
        ],
        commonMistake: isJava
          ? "Fazer `System.out.println(\"Soma: \" + a + b)` sem parênteses — isso concatena os números como texto em vez de somar! Use `(a + b)`."
          : "Fazer `\"Soma: \" + a + b` sem parênteses concatena os dígitos em texto (`105`) em vez de somar (`15`).",
      };

    case 4:
      return {
        conceptTitle: "Operador Módulo (%)",
        howItWorks:
          "O operador `%` retorna o **resto** da divisão inteira. Por exemplo, `10 % 3` dá `1` (pois 3×3=9, sobra 1), e `10 % 2` dá `0` (divisão exata).",
        syntaxExample: isJava
          ? `int resto = 17 % 5; // 2\nSystem.out.println("Resto: " + resto);`
          : `const resto = 17 % 5; // 2\nconsole.log("Resto:", resto);`,
        hints: [
          "Guarde o dividendo e o divisor em variáveis (ou use os números do enunciado).",
          "Aplique o operador `%` entre eles: `a % b`.",
          `Imprima o resultado com \`${print}\` no formato esperado.`,
        ],
        commonMistake: "Confundir `%` com porcentagem — em programação, `%` sempre calcula o resto da divisão.",
      };

    case 5:
      return {
        conceptTitle: isJava ? "Casting (Conversão de Tipos)" : "Conversão Explícita (Number, parseInt, String)",
        howItWorks: isJava
          ? "Para converter um `double` em `int`, você faz um cast explícito colocando `(int)` antes do valor: `int inteiro = (int) decimal;`. Isso descarta a parte decimal."
          : "Para transformar texto em número use `Number(texto)`, `parseInt(texto)` ou `parseFloat(texto)`. Para transformar número em texto use `String(num)`.",
        syntaxExample: isJava
          ? `double preco = 19.99;\nint semCentavos = (int) preco; // 19\nint qtd = Integer.parseInt("42");`
          : `const texto = "42";\nconst numero = Number(texto);\nconsole.log(numero + 8); // 50`,
        hints: [
          isJava
            ? "Comece com a variável de origem (`double` ou `String`) definida no enunciado."
            : "Identifique qual valor está em texto ou decimal e escolha `Number()`, `parseInt()` ou `String()`.",
          isJava
            ? "Use `(int) valor` para converter `double` para `int`, ou `Integer.parseInt(texto)` / `Double.parseDouble(texto)` para `String`."
            : "Guarde o valor convertido em uma nova variável para comparar o antes e o depois.",
          "Imprima o valor convertido e confira se o tipo/formato bate com a saída esperada.",
        ],
        commonMistake: isJava
          ? "Achar que `(int) 9.9` arredonda para `10` — o cast apenas corta as casas decimais e resulta em `9`."
          : "Somar uma string numérica com número (`\"10\" + 5` vira `\"105\"`) sem converter com `Number()` antes.",
      };

    case 6:
      return {
        conceptTitle: "Métodos de String (Texto)",
        howItWorks: isJava
          ? "Strings têm métodos prontos para manipular texto: `.toUpperCase()` (maiúsculas), `.toLowerCase()` (minúsculas), `.length()` (tamanho) e `+` para concatenar."
          : "Strings possuem métodos embutidos: `.toUpperCase()`, `.toLowerCase()`, `.trim()`, `.length` (propriedade, sem parênteses) e template strings com crase `` `Olá, ${nome}` ``.",
        syntaxExample: isJava
          ? `String curso = "Java";\nSystem.out.println(curso.toUpperCase());\nSystem.out.println("Tamanho: " + curso.length());`
          : `const curso = "JavaScript";\nconsole.log(curso.toUpperCase());\nconsole.log(\`Tamanho: \${curso.length}\`);`,
        hints: [
          "Crie a(s) variável(is) de texto conforme pedido no enunciado.",
          isJava
            ? "Chame os métodos na própria variável: `texto.toUpperCase()`, `texto.length()`, etc."
            : "Use template string com crase (`` `...${variavel}...` ``) ou `+` e métodos como `.toUpperCase()` e `.length`.",
          "Lembre-se que métodos de String não alteram a original — eles devolvem uma nova String.",
        ],
        commonMistake: isJava
          ? "Esquecer os parênteses em `.length()` no Java (para `String` é método, diferente de arrays)."
          : "Colocar parênteses em `.length()` no JS — em JavaScript `length` é propriedade, não função.",
      };

    case 7:
      return {
        conceptTitle: "Cálculo de Média e Precedência de Operadores",
        howItWorks:
          "Na matemática e na programação, multiplicação e divisão acontecem antes da soma. Por isso, para calcular uma média, **coloque a soma entre parênteses** antes de dividir: `(n1 + n2 + n3) / 3`.",
        syntaxExample: isJava
          ? `double n1 = 7.5, n2 = 8.0, n3 = 9.5;\ndouble media = (n1 + n2 + n3) / 3.0;\nSystem.out.printf("Média: %.2f%n", media);`
          : `const n1 = 7.5, n2 = 8.0, n3 = 9.5;\nconst media = (n1 + n2 + n3) / 3;\nconsole.log("Média:", media.toFixed(2));`,
        hints: [
          "Declare as notas em variáveis numéricas (use `double` no Java).",
          "Some todas as notas **dentro de parênteses** e divida pela quantidade de notas.",
          "Imprima a média formatada conforme o resultado esperado.",
        ],
        commonMistake: "Escrever `n1 + n2 + n3 / 3` sem parênteses — isso divide apenas `n3` por 3 e dá uma média errada!",
      };

    case 8:
      return {
        conceptTitle: "Tradução de Fórmula Matemática para Código",
        howItWorks:
          "Para converter Celsius para Fahrenheit, use `F = (C * 9 / 5) + 32` (ou `C * 1.8 + 32`). O segredo é respeitar a ordem das operações com parênteses e usar números decimais.",
        syntaxExample: isJava
          ? `double celsius = 25.0;\ndouble fahrenheit = (celsius * 9.0 / 5.0) + 32;\nSystem.out.println(fahrenheit);`
          : `const celsius = 25;\nconst fahrenheit = (celsius * 9) / 5 + 32;\nconsole.log(fahrenheit);`,
        hints: [
          "Declare a temperatura inicial em Celsius.",
          isJava
            ? "Aplique `(celsius * 9.0 / 5.0) + 32` (use `9.0 / 5.0` e não `9 / 5`!)."
            : "Aplique `(celsius * 9) / 5 + 32` e salve em `fahrenheit`.",
          "Imprima o resultado com o texto/unidade pedido no exemplo.",
        ],
        commonMistake: isJava
          ? "Escrever `9 / 5` com inteiros no Java dá `1` em vez de `1.8`! Use sempre `9.0 / 5.0` ou `1.8`."
          : "Inverter a ordem da fórmula (somar 32 antes de multiplicar por 1.8).",
      };

    case 9:
      return {
        conceptTitle: "Estrutura Condicional if / else",
        howItWorks:
          "O `if (condição)` executa um bloco se a condição for verdadeira; caso contrário, o bloco `else` é executado. Para maioridade, comparamos `idade >= 18`.",
        syntaxExample: isJava
          ? `int pontos = 80;\nif (pontos >= 60) {\n    System.out.println("Passou");\n} else {\n    System.out.println("Tente novamente");\n}`
          : `const pontos = 80;\nif (pontos >= 60) {\n  console.log("Passou");\n} else {\n  console.log("Tente novamente");\n}`,
        hints: [
          "Declare a variável `idade` com o valor de teste.",
          "Escreva `if (idade >= 18)` para o caso de maior de idade e `else` para o caso contrário.",
          `Dentro de cada bloco \`{}\`, use \`${print}\` com a mensagem exata do enunciado.`,
        ],
        commonMistake: "Usar `idade > 18` em vez de `idade >= 18` — quem tem exatamente 18 anos já é maior de idade!",
      };

    case 10:
      return {
        conceptTitle: "Condicional com Operador Módulo (Par ou Ímpar)",
        howItWorks:
          "Um número é par quando o resto da divisão por 2 é zero (`numero % 2 == 0`). Combine essa expressão dentro de um `if / else`.",
        syntaxExample: isJava
          ? `int n = 8;\nif (n % 2 == 0) {\n    System.out.println("Par");\n} else {\n    System.out.println("Ímpar");\n}`
          : `const n = 8;\nif (n % 2 === 0) {\n  console.log("Par");\n} else {\n  console.log("Ímpar");\n}`,
        hints: [
          "Declare o número que será testado.",
          isJava
            ? "Teste `if (numero % 2 == 0)`."
            : "Teste `if (numero % 2 === 0)`.",
          "No `if`, imprima que é Par; no `else`, imprima que é Ímpar.",
        ],
        commonMistake: "Usar `=` (atribuição) em vez de `==` / `===` (comparação) dentro do `if`.",
      };

    case 11:
      return {
        conceptTitle: "Múltiplas Condições com if / else if / else",
        howItWorks:
          "Quando existem 3 ou mais possibilidades (positivo, negativo ou zero), encadeamos `if`, `else if` e `else`. Apenas o primeiro bloco verdadeiro será executado.",
        syntaxExample: isJava
          ? `if (saldo > 0) {\n    System.out.println("Positivo");\n} else if (saldo < 0) {\n    System.out.println("Negativo");\n} else {\n    System.out.println("Zero");\n}`
          : `if (saldo > 0) {\n  console.log("Positivo");\n} else if (saldo < 0) {\n  console.log("Negativo");\n} else {\n  console.log("Zero");\n}`,
        hints: [
          "Comece testando se o número é maior que zero (`numero > 0`).",
          "Adicione `else if (numero < 0)` para números negativos.",
          "Use `else` para o único caso restante: quando o número é zero.",
        ],
        commonMistake: "Escrever dois `if` separados em vez de `else if`, fazendo o `else` do segundo `if` disparar mesmo para números positivos.",
      };

    case 12:
      return {
        conceptTitle: "Comparação entre Dois Valores",
        howItWorks:
          "Compare as duas variáveis com `>` (ou `<`). Também é boa prática prever o caso de empate (`else if` ou `else`).",
        syntaxExample: isJava
          ? `if (a > b) {\n    System.out.println("Maior: " + a);\n} else if (b > a) {\n    System.out.println("Maior: " + b);\n} else {\n    System.out.println("Iguais");\n}`
          : `if (a > b) {\n  console.log("Maior:", a);\n} else if (b > a) {\n  console.log("Maior:", b);\n} else {\n  console.log("Iguais");\n}`,
        hints: [
          "Declare as duas variáveis numéricas (`a` e `b`).",
          "Use `if (a > b)` para verificar se o primeiro é maior.",
          "Use `else if (b > a)` (ou `else`) para exibir o maior valor no formato pedido.",
        ],
        commonMistake: "Esquecer o caso em que os dois números são iguais.",
      };

    case 13:
      return {
        conceptTitle: "Faixas de Decisão (Aprovado / Recuperação / Reprovado)",
        howItWorks:
          "Para classificar uma nota em faixas, teste sempre do maior limite para o menor (ex: `>= 7`, depois `>= 5`, e por fim `else`). Assim cada faixa fica limpa e sem sobreposição.",
        syntaxExample: isJava
          ? `if (nota >= 7) {\n    System.out.println("Aprovado");\n} else if (nota >= 5) {\n    System.out.println("Recuperação");\n} else {\n    System.out.println("Reprovado");\n}`
          : `if (nota >= 7) {\n  console.log("Aprovado");\n} else if (nota >= 5) {\n  console.log("Recuperação");\n} else {\n  console.log("Reprovado");\n}`,
        hints: [
          "Declare a nota (ou calcule a média primeiro, conforme o enunciado).",
          "Teste primeiro a maior faixa (`nota >= 7` para Aprovado) e depois a intermediária (`nota >= 5` para Recuperação).",
          "Finalize com `else` para Reprovado.",
        ],
        commonMistake: "Testar `nota >= 5` antes de `nota >= 7` — uma nota `8` entraria em Recuperação!",
      };

    case 14:
      return {
        conceptTitle: "Cálculo Condicional de Porcentagem (Desconto)",
        howItWorks:
          "Para aplicar 10% de desconto em um valor, multiplique por `0.90` (ou faça `valor - valor * 0.10`). Coloque esse cálculo dentro de um `if` que verifica se a compra atingiu o mínimo.",
        syntaxExample: isJava
          ? `double total = 150.0;\nif (total >= 100.0) {\n    total = total * 0.9;\n}\nSystem.out.println("Final: " + total);`
          : `let total = 150;\nif (total >= 100) {\n  total = total * 0.9;\n}\nconsole.log("Final:", total);`,
        hints: [
          "Declare o valor da compra e verifique o limite mínimo exigido no enunciado.",
          "Se atingir o limite, calcule `valorFinal = valor * (1 - percentual / 100)` (ex: 10% → `* 0.90`).",
          "Caso contrário, mantenha o valor original e imprima o total final.",
        ],
        commonMistake: "Multiplicar por `0.10` e exibir isso como valor final (isso é só o desconto, não o preço com desconto!).",
      };

    case 15:
      return {
        conceptTitle: "Estrutura switch / case",
        howItWorks: isJava
          ? "O `switch` compara uma variável contra vários valores fixos (`case 1:`, `case 2:`, ...). No Java moderno você pode usar `case 1 -> ...;` (sem precisar de `break`) ou o clássico `case 1: ... break;`."
          : "O `switch (valor)` testa igualdade exata (`===`) em cada `case`. Sempre coloque `break;` ao final de cada `case` e um `default:` para valores inválidos.",
        syntaxExample: isJava
          ? `int opcao = 2;\nswitch (opcao) {\n    case 1 -> System.out.println("Iniciar");\n    case 2 -> System.out.println("Configurações");\n    default -> System.out.println("Inválido");\n}`
          : `const opcao = 2;\nswitch (opcao) {\n  case 1:\n    console.log("Iniciar");\n    break;\n  case 2:\n    console.log("Configurações");\n    break;\n  default:\n    console.log("Inválido");\n}`,
        hints: [
          "Declare `dia = 3` (ou o número do enunciado) e abra `switch (dia) { ... }`.",
          "Mapeie os casos de `1` (Domingo) até `7` (Sábado) e adicione `default` para dia inválido.",
          isJava
            ? "Se usar `case 1:` tradicional, não esqueça o `break;`. Com `case 1 ->` o Java já interrompe automaticamente."
            : "Coloque `break;` no final de cada `case` para não imprimir os dias seguintes juntos.",
        ],
        commonMistake: "Esquecer o `break;` no `switch` tradicional — o programa imprime Terça, Quarta, Quinta... tudo de uma vez (fall-through)!",
      };

    case 16:
      return {
        conceptTitle: "Despacho de Operações com switch",
        howItWorks:
          "Você pode usar um `switch` sobre o símbolo da operação (`'+'`, `'-'`, `'*'`, `'/'`) para escolher qual conta executar entre dois números.",
        syntaxExample: isJava
          ? `char op = '+';\nswitch (op) {\n    case '+' -> System.out.println(a + b);\n    case '-' -> System.out.println(a - b);\n    default -> System.out.println("Operação inválida");\n}`
          : `const op = "+";\nswitch (op) {\n  case "+": console.log(a + b); break;\n  case "-": console.log(a - b); break;\n  default: console.log("Operação inválida");\n}`,
        hints: [
          "Declare os dois números (`a`, `b`) e a variável `operacao`.",
          "Crie um `case` para cada operador (`+`, `-`, `*`, `/`) e um `default`.",
          "Na divisão (`/`), confira se `b != 0` para evitar divisão por zero.",
        ],
        commonMistake: isJava
          ? "Usar aspas duplas `\"+\"` em uma variável `char` (em Java `char` usa aspas simples `'+'`, enquanto `String` usa duplas `\"+\"`)."
          : "Esquecer o `break;` após cada operação.",
      };

    case 17:
      return {
        conceptTitle: "Laço de Repetição for (Contagem Crescente)",
        howItWorks:
          "O `for` tem 3 partes separadas por `;`: **início** (`i = 1`), **condição para continuar** (`i <= 10`) e **passo** (`i++`, que soma 1 a cada volta).",
        syntaxExample: isJava
          ? `for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}`
          : `for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}`,
        hints: [
          isJava ? "Comece com `for (int i = 1; i <= 10; i++)`." : "Comece com `for (let i = 1; i <= 10; i++)`.",
          `Dentro das chaves, imprima \`i\` com \`${print}\`.`,
          "Confira se a condição usa `<= 10` para incluir o número 10.",
        ],
        commonMistake: "Usar `i < 10` em vez de `i <= 10`, fazendo a contagem parar no 9.",
      };

    case 18:
      return {
        conceptTitle: "Laço for Decrescente (Contagem Regressiva)",
        howItWorks:
          "Para contar de trás para frente, comece no número maior (`i = 10`), continue enquanto `i >= 1` e diminua 1 por volta usando `i--`.",
        syntaxExample: isJava
          ? `for (int i = 5; i >= 1; i--) {\n    System.out.println(i);\n}`
          : `for (let i = 5; i >= 1; i--) {\n  console.log(i);\n}`,
        hints: [
          "Inicie `i` no valor máximo da contagem (ex: `10`).",
          "Use a condição `i >= 1` (ou `i >= 0`, conforme a saída esperada) e o passo `i--`.",
          "Imprima `i` em cada iteração.",
        ],
        commonMistake: "Escrever `i++` em vez de `i--` em uma contagem regressiva — isso cria um loop infinito!",
      };

    case 19:
      return {
        conceptTitle: "Filtrando dentro de um Laço for",
        howItWorks:
          "Você pode percorrer de 1 a 20 e checar `if (i % 2 == 0)` dentro do laço — ou começar em `2` e pular de 2 em 2 com `i += 2`!",
        syntaxExample: isJava
          ? `for (int i = 2; i <= 10; i += 2) {\n    System.out.println(i);\n}`
          : `for (let i = 2; i <= 10; i += 2) {\n  console.log(i);\n}`,
        hints: [
          "Monte um `for` que vá até `20` (`i <= 20`).",
          "Ou pule de 2 em 2 (`i = 2; i <= 20; i += 2`) ou filtre com `if (i % 2 == 0)`.",
          "Imprima apenas os números pares.",
        ],
        commonMistake: "Usar `i + 2` em vez de `i += 2` no passo do `for` (sem o `=`, `i` nunca muda e entra em loop infinito!).",
      };

    case 20:
      return {
        conceptTitle: "Laço for Gerando Tabuada",
        howItWorks:
          "Fixe uma variável `numero` (ex: `7`) e use um `for` de `1` até `10`. A cada volta, calcule `numero * i` e imprima no formato `7 x 1 = 7`.",
        syntaxExample: isJava
          ? `int num = 5;\nfor (int i = 1; i <= 10; i++) {\n    System.out.println(num + " x " + i + " = " + (num * i));\n}`
          : `const num = 5;\nfor (let i = 1; i <= 10; i++) {\n  console.log(\`\${num} x \${i} = \${num * i}\`);\n}`,
        hints: [
          "Declare a variável do número da tabuada pedida no enunciado.",
          "Faça um `for` com `i` indo de `1` até `10`.",
          "Imprima concatenando `num`, `\" x \"`, `i`, `\" = \"` e `(num * i)`.",
        ],
        commonMistake: "Começar `i` em `0` quando a saída esperada começa em `x 1`.",
      };

    case 21:
      return {
        conceptTitle: "Variável Acumuladora com Laço for",
        howItWorks:
          "Crie uma variável `soma = 0` **fora** do laço. A cada volta do `for`, some o valor atual usando `soma += i`. Ao final do laço, `soma` terá o total.",
        syntaxExample: isJava
          ? `int soma = 0;\nfor (int i = 1; i <= 10; i++) {\n    soma += i;\n}\nSystem.out.println("Total: " + soma);`
          : `let soma = 0;\nfor (let i = 1; i <= 10; i++) {\n  soma += i;\n}\nconsole.log("Total:", soma);`,
        hints: [
          isJava ? "Declare `int soma = 0;` antes do `for`." : "Declare `let soma = 0;` antes do `for` (precisa ser `let`, não `const`!).",
          "Dentro do `for (i = 1; i <= 100; i++)`, acumule com `soma += i;`.",
          "Imprima `soma` **depois** de fechar a chave `}` do `for`.",
        ],
        commonMistake: "Declarar `soma = 0` dentro do `for` (zera a cada volta) ou imprimir `soma` dentro do `for` (imprime 100 linhas em vez de 1).",
      };

    case 22:
      return {
        conceptTitle: "Laço while",
        howItWorks:
          "No `while (condição)`, você inicializa o contador **antes** do laço e **atualiza** o contador (`i++`) **dentro** do bloco. Ele repete enquanto a condição for verdadeira.",
        syntaxExample: isJava
          ? `int i = 1;\nwhile (i <= 5) {\n    System.out.println(i);\n    i++;\n}`
          : `let i = 1;\nwhile (i <= 5) {\n  console.log(i);\n  i++;\n}`,
        hints: [
          isJava ? "Inicialize `int i = 1;` antes do `while`." : "Inicialize `let i = 1;` antes do `while`.",
          "Escreva `while (i <= 5)` (ou o limite pedido no enunciado).",
          "Imprima `i` e **não esqueça** de colocar `i++` na última linha do `while`.",
        ],
        commonMistake: "Esquecer o `i++` dentro do `while` — a condição fica sempre verdadeira e trava em loop infinito!",
      };

    case 23:
      return {
        conceptTitle: "Acumulador Multiplicativo (Fatorial)",
        howItWorks:
          "O fatorial de `n` (`n!`) é `1 * 2 * 3 * ... * n`. Como vamos **multiplicar**, o acumulador precisa começar em **`1`** (e não em `0`, pois qualquer número vezes 0 dá 0!).",
        syntaxExample: isJava
          ? `int fatorial = 1;\nfor (int i = 1; i <= 4; i++) {\n    fatorial *= i;\n}\nSystem.out.println(fatorial); // 24`
          : `let fatorial = 1;\nfor (let i = 1; i <= 4; i++) {\n  fatorial *= i;\n}\nconsole.log(fatorial); // 24`,
        hints: [
          "Inicialize `fatorial = 1` fora do laço.",
          "Percorra `i` de `1` até `n` multiplicando `fatorial *= i;`.",
          "Imprima o resultado após o término do laço.",
        ],
        commonMistake: "Inicializar `fatorial = 0` — o resultado final sempre será `0`!",
      };

    case 24:
      return {
        conceptTitle: "Múltiplos com Laço e Módulo (%)",
        howItWorks:
          "Um número é múltiplo de 3 quando `i % 3 == 0`. Percorra o intervalo pedido com `for` e imprima apenas os que passarem no teste.",
        syntaxExample: isJava
          ? `for (int i = 1; i <= 15; i++) {\n    if (i % 3 == 0) System.out.println(i);\n}`
          : `for (let i = 1; i <= 15; i++) {\n  if (i % 3 === 0) console.log(i);\n}`,
        hints: [
          "Crie um `for` percorrendo o intervalo inteiro pedido no enunciado.",
          "Dentro do laço, coloque `if (i % 3 == 0)` (ou `=== 0` no JS).",
          "Imprima `i` quando a condição for verdadeira.",
        ],
        commonMistake: "Usar `i / 3 == 0` em vez de `i % 3 == 0`.",
      };

    case 25:
      return {
        conceptTitle: isJava ? "Arrays Fixos em Java" : "Criando e Percorrendo Arrays",
        howItWorks: isJava
          ? "Um array guarda vários valores do mesmo tipo em sequência: `int[] numeros = {10, 20, 30};`. Os índices começam em `0` e o tamanho é `numeros.length`."
          : "Um array guarda vários itens entre colchetes: `const numeros = [10, 20, 30];`. O primeiro item está no índice `0` e o tamanho em `numeros.length`.",
        syntaxExample: isJava
          ? `int[] nums = {10, 20, 30};\nfor (int n : nums) {\n    System.out.println(n);\n}`
          : `const nums = [10, 20, 30];\nfor (const n of nums) {\n  console.log(n);\n}`,
        hints: [
          isJava
            ? "Declare o array com os valores do enunciado: `int[] numeros = { ... };`."
            : "Declare o array: `const numeros = [ ... ];`.",
          isJava
            ? "Percorra com `for (int i = 0; i < numeros.length; i++)` ou enhanced for `for (int n : numeros)`."
            : "Percorra com `for (const n of numeros)` ou `numeros.forEach((n) => console.log(n))`.",
          "Imprima cada elemento na ordem pedida.",
        ],
        commonMistake: "Usar `i <= array.length` no `for` — como os índices vão de `0` até `length - 1`, isso estoura o limite do array!",
      };

    case 26:
      return {
        conceptTitle: "Somando Elementos de um Array",
        howItWorks:
          "Combine um acumulador `soma = 0` fora do laço com um `for` que percorre o array somando cada elemento (`soma += n`).",
        syntaxExample: isJava
          ? `int[] valores = {5, 10, 15};\nint soma = 0;\nfor (int v : valores) soma += v;\nSystem.out.println(soma);`
          : `const valores = [5, 10, 15];\nlet soma = 0;\nfor (const v of valores) soma += v;\nconsole.log(soma);`,
        hints: [
          "Declare o array de números e inicialize `soma = 0`.",
          "Percorra cada elemento do array acumulando `soma += elemento`.",
          "Imprima `soma` após finalizar o laço.",
        ],
        commonMistake: "Somar o índice `i` (`soma += i`) em vez do elemento (`soma += numeros[i]`).",
      };

    case 27:
      return {
        conceptTitle: "Encontrando o Maior Valor em um Array",
        howItWorks:
          "Comece assumindo que o primeiro item é o maior (`maior = numeros[0]`). Depois percorra o array: sempre que achar `n > maior`, atualize `maior = n`.",
        syntaxExample: isJava
          ? `int[] nums = {4, 19, 7};\nint maior = nums[0];\nfor (int n : nums) {\n    if (n > maior) maior = n;\n}\nSystem.out.println(maior);`
          : `const nums = [4, 19, 7];\nlet maior = nums[0];\nfor (const n of nums) {\n  if (n > maior) maior = n;\n}\nconsole.log(maior);`,
        hints: [
          "Inicialize `maior` com `numeros[0]` (melhor do que `0`, pois funciona até com números negativos!).",
          "Percorra todos os itens comparando `if (item > maior)`.",
          "Quando encontrar um maior, faça `maior = item` e imprima no final.",
        ],
        commonMistake: "Inicializar `maior = 0` quando o array pode conter números negativos (o resultado seria `0`, que nem está no array!).",
      };

    case 28:
      return {
        conceptTitle: isJava ? "Lista Dinâmica com ArrayList" : "Adicionando Itens com push() e length",
        howItWorks: isJava
          ? "`ArrayList<String>` permite adicionar itens dinamicamente com `.add(...)` e consultar o tamanho com `.size()` (lembre de importar `java.util.ArrayList`)."
          : "Comece com um array vazio `const nomes = [];`, adicione itens ao final com `nomes.push(\"Ana\")` e consulte a quantidade com `nomes.length`.",
        syntaxExample: isJava
          ? `import java.util.ArrayList;\nvar frutas = new ArrayList<String>();\nfrutas.add("Maçã");\nSystem.out.println("Total: " + frutas.size());`
          : `const frutas = [];\nfrutas.push("Maçã", "Banana");\nconsole.log("Total:", frutas.length);\nfor (const f of frutas) console.log(f);`,
        hints: [
          isJava
            ? "Crie `ArrayList<String> nomes = new ArrayList<>();` e use `.add(...)` para inserir os 3 nomes."
            : "Crie `const nomes = [];` e adicione os nomes usando `nomes.push(...)`.",
          isJava
            ? "Imprima `\"Total: \" + nomes.size()` antes de listar os nomes."
            : "Imprima `\"Total: \" + nomes.length` antes de listar os nomes.",
          "Percorra a lista com um `for` imprimindo um nome por linha.",
        ],
        commonMistake: isJava
          ? "Esquecer o `import java.util.ArrayList;` no topo do arquivo ou usar `.length` em vez de `.size()`."
          : "Imprimir o array direto (`console.log(nomes)`) quando a saída esperada pede um nome por linha.",
      };

    case 29:
      return {
        conceptTitle: "Buscando um Item na Lista",
        howItWorks: isJava
          ? "Você pode verificar se um item existe usando `lista.contains(alvo)` ou percorrendo com `for` e comparando strings com `.equals(alvo)` (nunca `==`!)."
          : "Use `lista.includes(alvo)` para saber se existe (true/false) ou `lista.indexOf(alvo)` para obter a posição (`-1` se não encontrar).",
        syntaxExample: isJava
          ? `if (nomes.contains("Bruno")) {\n    System.out.println("Encontrado!");\n}`
          : `if (nomes.includes("Bruno")) {\n  console.log("Encontrado!");\n}`,
        hints: [
          "Crie a lista de nomes e a variável com o nome procurado.",
          isJava
            ? "Use `nomes.contains(procurado)` ou um `for` com `nome.equalsIgnoreCase(procurado)`."
            : "Use `nomes.includes(procurado)` dentro de um `if / else`.",
          "Exiba a mensagem de encontrado ou não encontrado conforme o resultado.",
        ],
        commonMistake: isJava
          ? "Comparar `String` com `==` no Java — sempre use `.equals()` ou `.equalsIgnoreCase()`!"
          : "Esquecer que a busca diferencia maiúsculas de minúsculas (`\"ana\" !== \"Ana\"`).",
      };

    case 30:
      return {
        conceptTitle: isJava ? "Removendo Itens de uma Lista" : "Removendo Itens de um Array",
        howItWorks: isJava
          ? "Em um `ArrayList`, `lista.remove(\"Item\")` remove pelo valor e `lista.remove(0)` remove pelo índice."
          : "No JavaScript, `splice(indice, 1)` remove no lugar (mutando o array), ou `filter(item => item !== alvo)` cria um novo array sem o item.",
        syntaxExample: isJava
          ? `nomes.remove("Bruno");\nSystem.out.println(nomes);`
          : `const filtrados = nomes.filter((n) => n !== "Bruno");\nconsole.log(filtrados);`,
        hints: [
          "Crie a lista inicial com os itens pedidos.",
          isJava
            ? "Chame `lista.remove(...)` passando o item ou índice a remover."
            : "Use `const idx = lista.indexOf(alvo); if (idx !== -1) lista.splice(idx, 1);` ou `.filter(...)`.",
          "Imprima a lista atualizada após a remoção.",
        ],
        commonMistake: isJava
          ? "Tentar remover um item enquanto percorre a lista com `for (String s : lista)` causa `ConcurrentModificationException`."
          : "Passar o texto direto para `splice(\"Bruno\")` em vez do índice numérico.",
      };

    case 31:
      return {
        conceptTitle: isJava ? "Criando seu Primeiro Método (void)" : "Criando sua Primeira Função",
        howItWorks: isJava
          ? "Um método que apenas executa uma ação sem devolver valor usa `void`. Para chamá-lo de dentro do `main`, declare como `static void nomeDoMetodo()`."
          : "Declare uma função com `function saudar() { ... }` e depois **chame-a** usando parênteses: `saudar();`. Declarar sem chamar não executa nada!",
        syntaxExample: isJava
          ? `static void mostrarBoasVindas() {\n    System.out.println("Bem-vindo!");\n}\n// no main:\nmostrarBoasVindas();`
          : `function mostrarBoasVindas() {\n  console.log("Bem-vindo!");\n}\nmostrarBoasVindas();`,
        hints: [
          isJava
            ? "Crie o método `static void ...()` fora do `main`, mas dentro da classe."
            : "Escreva `function ...() { ... }` com o `console.log` dentro.",
          "Chame o método/função pelo nome seguido de `()`.",
          "Verifique se o texto impresso corresponde ao esperado.",
        ],
        commonMistake: "Declarar a função/método mas esquecer de chamá-la (o console fica vazio!).",
      };

    case 32:
      return {
        conceptTitle: isJava ? "Método com Parâmetros" : "Função com Parâmetros",
        howItWorks: isJava
          ? "Parâmetros são variáveis de entrada declaradas nos parênteses do método: `static void saudar(String nome)`. Ao chamar, você passa o valor: `saudar(\"Ana\")`."
          : "Parâmetros funcionam como entradas da função: `function saudar(nome) { ... }`. Cada chamada pode passar um valor diferente.",
        syntaxExample: isJava
          ? `static void cumprimentar(String nome) {\n    System.out.println("Olá, " + nome + "!");\n}`
          : `function cumprimentar(nome) {\n  console.log(\`Olá, \${nome}!\`);\n}\ncumprimentar("Ana");`,
        hints: [
          "Defina o(s) parâmetro(s) dentro dos parênteses da declaração.",
          "Use o nome do parâmetro dentro do corpo para montar a saída.",
          "Faça a chamada passando o(s) argumento(s) pedido(s) no enunciado.",
        ],
        commonMistake: "Fixar um valor fixo (hardcoded) dentro da função ignorando o parâmetro recebido.",
      };

    case 33:
      return {
        conceptTitle: isJava ? "Método com Retorno (return)" : "Função com Retorno (return)",
        howItWorks: isJava
          ? "Troque `void` pelo tipo do resultado (ex: `int`, `double`) e devolva o valor com `return`. Quem chama guarda o resultado ou imprime diretamente."
          : "Use `return valor;` para devolver o resultado para quem chamou a função. Sem `return`, a função devolve `undefined`.",
        syntaxExample: isJava
          ? `static int somar(int a, int b) {\n    return a + b;\n}\n// no main:\nSystem.out.println(somar(4, 6));`
          : `function somar(a, b) {\n  return a + b;\n}\nconsole.log(somar(4, 6));`,
        hints: [
          isJava
            ? "Defina o tipo de retorno (ex: `static int ...`) em vez de `void`."
            : "Crie a função recebendo os parâmetros e finalize com `return ...;`.",
          "No código principal, chame a função e guarde o retorno em uma variável (ou passe direto para impressão).",
          `Imprima o valor retornado usando \`${print}\`.`,
        ],
        commonMistake: "Dar `console.log`/`println` dentro da função em vez de `return`, ou colocar código depois do `return` (ele nunca roda).",
      };

    case 34:
      return {
        conceptTitle: "Função Predicado (Retorno Booleano)",
        howItWorks:
          "Uma função que responde 'sim ou não' devolve diretamente a expressão lógica: `return numero % 2 == 0;` (no JS, `=== 0`).",
        syntaxExample: isJava
          ? `static boolean ehPositivo(int n) {\n    return n > 0;\n}`
          : `function ehPositivo(n) {\n  return n > 0;\n}`,
        hints: [
          isJava
            ? "Declare `static boolean ehPar(int numero)`."
            : "Declare `function ehPar(numero)`.",
          isJava ? "Retorne `numero % 2 == 0;`." : "Retorne `numero % 2 === 0;`.",
          "Teste chamando `ehPar(...)` com números pares e ímpares e imprimindo o resultado.",
        ],
        commonMistake: "Retornar o texto `\"true\"` em vez do booleano `true`.",
      };

    case 35:
      return {
        conceptTitle: "Função de Cálculo com Múltiplos Parâmetros",
        howItWorks:
          "Receba base e altura como parâmetros (separados por vírgula), calcule a área (`base * altura`) e devolva o resultado com `return`.",
        syntaxExample: isJava
          ? `static double calcularArea(double base, double altura) {\n    return base * altura;\n}`
          : `function calcularArea(base, altura) {\n  return base * altura;\n}`,
        hints: [
          "Declare a função recebendo dois parâmetros: `base` e `altura`.",
          "Retorne `base * altura` (ou a fórmula exata pedida no enunciado).",
          "Chame a função com os valores de teste e imprima o resultado.",
        ],
        commonMistake: "Inverter a ordem dos parâmetros ou esquecer de declarar o tipo do segundo parâmetro no Java (`double a, double b`, não `double a, b`).",
      };

    case 36:
      return {
        conceptTitle: "Função de Decisão (Maior de Três)",
        howItWorks:
          "Receba `a`, `b` e `c`. Uma forma bem limpa é assumir `maior = a`, depois testar `if (b > maior) maior = b;` e `if (c > maior) maior = c;`, e retornar `maior`.",
        syntaxExample: isJava
          ? `static int maiorDeTres(int a, int b, int c) {\n    int maior = a;\n    if (b > maior) maior = b;\n    if (c > maior) maior = c;\n    return maior;\n}`
          : `function maiorDeTres(a, b, c) {\n  let maior = a;\n  if (b > maior) maior = b;\n  if (c > maior) maior = c;\n  return maior;\n}`,
        hints: [
          "Declare a função com 3 parâmetros (`a`, `b`, `c`).",
          "Compare sequencialmente atualizando `maior` (ou use `Math.max`).",
          "Retorne `maior` e imprima o resultado da chamada.",
        ],
        commonMistake: "Esquecer de cobrir empates quando se escreve condições longas com `a > b && a > c` (use `>=` ou o padrão `maior = a`).",
      };

    case 37:
      return {
        conceptTitle: isJava ? "Alterando Atributos / Setters de Objetos" : "Atualizando Propriedades de Objetos",
        howItWorks: isJava
          ? "Depois de criar um objeto `Pessoa`, você pode atualizar seus dados chamando setters (`p.setIdade(26)`) ou métodos específicos da classe."
          : "Mesmo declarado com `const`, você pode alterar as propriedades internas de um objeto: `pessoa.idade = 26;`.",
        syntaxExample: isJava
          ? `p.setIdade(26);\nSystem.out.println(p.getNome() + " - " + p.getIdade());`
          : `pessoa.idade = 26;\nconsole.log(pessoa.nome, pessoa.idade);`,
        hints: [
          "Crie o objeto `pessoa` com os dados iniciais.",
          "Atualize o(s) atributo(s) solicitado(s) (ex: idade ou nome).",
          "Imprima os dados antes e/ou depois da alteração conforme pedido.",
        ],
        commonMistake: "Achar que `const` no JS impede mudar `pessoa.idade` — `const` só impede reatribuir `pessoa = outroObjeto`.",
      };

    case 38:
      return {
        conceptTitle: "Coleção (Lista) de Objetos",
        howItWorks: isJava
          ? "Use `List<Pessoa> pessoas = new ArrayList<>();`, adicione instâncias com `.add(new Pessoa(...))` e percorra com `for (Pessoa p : pessoas)`."
          : "Crie um array contendo objetos: `const pessoas = [{ nome: \"Ana\", idade: 20 }, ...];` e percorra com `for (const p of pessoas)`.",
        syntaxExample: isJava
          ? `var pessoas = new ArrayList<Pessoa>();\npessoas.add(new Pessoa("Ana", 20));\nfor (Pessoa p : pessoas) System.out.println(p.getNome());`
          : `const pessoas = [{ nome: "Ana", idade: 20 }];\nfor (const p of pessoas) console.log(p.nome, p.idade);`,
        hints: [
          "Crie a lista/array e adicione os objetos `Pessoa` pedidos no enunciado.",
          "Percorra a coleção com um `for` acessando o objeto atual.",
          "Imprima os atributos de cada pessoa no formato esperado.",
        ],
        commonMistake: "Tentar acessar `pessoas.nome` na lista inteira em vez de `p.nome` dentro do laço.",
      };

    case 39:
      return {
        conceptTitle: "Filtrando Lista de Objetos",
        howItWorks:
          "Percorra a lista de pessoas e aplique `if (p.idade >= 18)` (no Java `p.getIdade() >= 18`) — ou use `.filter(...)` / `.stream().filter(...)`.",
        syntaxExample: isJava
          ? `for (Pessoa p : pessoas) {\n    if (p.getIdade() >= 18) System.out.println(p.getNome());\n}`
          : `const maiores = pessoas.filter((p) => p.idade >= 18);\nmaiores.forEach((p) => console.log(p.nome));`,
        hints: [
          "Monte a lista com pessoas maiores e menores de idade.",
          "Verifique `idade >= 18` para cada pessoa.",
          "Imprima apenas os nomes/dados de quem passou no filtro.",
        ],
        commonMistake: "Usar `>` em vez de `>= 18` e deixar de fora quem tem exatamente 18 anos.",
      };

    case 40:
      return {
        conceptTitle: "Gerenciando Estado Interno de um Objeto",
        howItWorks:
          "Um objeto pode guardar seu estado atual (ex: `ligado = false`) e métodos/ações que mudam esse estado (`ligar()`, `desligar()`).",
        syntaxExample: isJava
          ? `carro.ligar();\nSystem.out.println("Ligado? " + carro.isLigado());`
          : `carro.ligado = true;\nconsole.log("Ligado?", carro.ligado);`,
        hints: [
          "Instancie/crie o objeto `carro` inicialmente desligado.",
          "Chame o método ou altere a propriedade para ligar/desligar conforme a sequência pedida.",
          "Imprima o estado após cada transição para confirmar.",
        ],
        commonMistake: "Esquecer de atualizar o estado booleano ao chamar a ação de ligar/desligar.",
      };

    case 41:
      return {
        conceptTitle: "Validação de Regras de Negócio em Objetos",
        howItWorks:
          "Antes de alterar um atributo (como `velocidade`), valide com `if`: por exemplo, só acelerar se o carro estiver ligado e não permitir velocidade negativa ou acima do limite.",
        syntaxExample: isJava
          ? `if (novaVelocidade < 0) {\n    System.out.println("Velocidade inválida");\n}`
          : `if (novaVelocidade < 0 || !carro.ligado) {\n  console.log("Ação não permitida");\n}`,
        hints: [
          "Identifique quais regras impedem a mudança de velocidade (ex: desligado, valor negativo ou limite máximo).",
          "Coloque a checagem `if` **antes** de alterar a velocidade.",
          "Teste tanto um caso válido quanto um inválido para ver a proteção funcionando.",
        ],
        commonMistake: "Alterar o valor primeiro e só depois validar — a validação sempre precisa vir antes!",
      };

    case 42:
      return {
        conceptTitle: "Comparando Dois Objetos pelos Atributos",
        howItWorks:
          "Crie dois objetos (`carro1` e `carro2`) e compare o atributo desejado (ex: ano ou velocidade) usando `if / else if / else`.",
        syntaxExample: isJava
          ? `if (c1.getVelocidade() > c2.getVelocidade()) {\n    System.out.println(c1.getModelo() + " é mais rápido");\n}`
          : `if (c1.velocidade > c2.velocidade) {\n  console.log(\`\${c1.modelo} é mais rápido\`);\n}`,
        hints: [
          "Crie dois carros com atributos diferentes.",
          "Compare o atributo numérico pedido (`>` / `<` / igualdade).",
          "Exiba qual carro venceu a comparação (ou se empataram).",
        ],
        commonMistake: "Comparar os objetos diretamente (`carro1 > carro2`) em vez de comparar seus atributos (`carro1.velocidade > carro2.velocidade`).",
      };

    case 43:
      return {
        conceptTitle: "Composição de Objetos (Objeto dentro de Objeto)",
        howItWorks:
          "Um objeto pode ter outro objeto como atributo/propriedade — por exemplo, `pessoa.carro`. Para acessar o modelo do carro da pessoa, encadeie pontos: `pessoa.carro.modelo`.",
        syntaxExample: isJava
          ? `pessoa.setCarro(carro);\nSystem.out.println(pessoa.getNome() + " dirige " + pessoa.getCarro().getModelo());`
          : `const pessoa = { nome: "Ana", carro: { modelo: "Civic" } };\nconsole.log(\`\${pessoa.nome} dirige \${pessoa.carro.modelo}\`);`,
        hints: [
          "Crie o objeto `carro` e o objeto `pessoa`.",
          "Associe o carro à pessoa (propriedade `carro` ou método `setCarro`).",
          "Imprima os dados combinados da pessoa e do carro dela.",
        ],
        commonMistake: "Tentar acessar `pessoa.carro.modelo` quando `pessoa.carro` ainda é `null`/`undefined`.",
      };

    case 44:
      return {
        conceptTitle: "Contagem Condicional em Lista de Objetos",
        howItWorks:
          "Crie um contador `ligados = 0` fora do laço. Percorra a lista de carros e, sempre que o carro estiver ligado, faça `ligados++`.",
        syntaxExample: isJava
          ? `int ligados = 0;\nfor (Carro c : carros) {\n    if (c.isLigado()) ligados++;\n}\nSystem.out.println("Ligados: " + ligados);`
          : `const ligados = carros.filter((c) => c.ligado).length;\nconsole.log("Ligados:", ligados);`,
        hints: [
          "Crie a lista de carros e ligue apenas alguns deles.",
          "Percorra a lista somando `1` no contador para cada carro ligado.",
          "Imprima o total de carros ligados ao final.",
        ],
        commonMistake: "Imprimir o contador dentro do laço em vez de imprimir apenas o total final.",
      };

    case 45:
    case 46:
    case 47:
    case 48:
    case 49:
    case 50: {
      const challengeGuides: Record<number, ExerciseGuide> = {
        45: {
          conceptTitle: "Desafio: Consolidação e Média da Turma",
          howItWorks:
            "Combine lista + acumulador + divisão pelo tamanho da lista (`soma / total`). Se precisar mostrar quem ficou acima da média, faça um segundo laço comparando cada nota com a `media`.",
          syntaxExample: isJava
            ? `double soma = 0;\nfor (double n : notas) soma += n;\ndouble media = soma / notas.size();`
            : `const media = notas.reduce((acc, n) => acc + n, 0) / notas.length;\nconsole.log("Média:", media.toFixed(2));`,
          hints: [
            "Guarde os alunos/notas em uma lista e calcule primeiro a soma total.",
            "Divida a soma pela quantidade de itens para obter a média da turma.",
            "Se o enunciado pedir, percorra novamente para listar quem ficou acima ou abaixo da média.",
          ],
          commonMistake: "Dividir por um número fixo (ex: `3`) em vez de usar o tamanho real da lista (`.size()` / `.length`).",
        },
        46: {
          conceptTitle: "Desafio: Busca de Entidade por Nome",
          howItWorks:
            "Crie uma função/método que recebe a lista e o nome procurado, percorre os objetos comparando o nome e retorna a pessoa encontrada (ou `null` se não achar).",
          syntaxExample: isJava
            ? `Pessoa encontrada = null;\nfor (Pessoa p : pessoas) {\n    if (p.getNome().equalsIgnoreCase(busca)) encontrada = p;\n}`
            : `const encontrada = pessoas.find((p) => p.nome.toLowerCase() === busca.toLowerCase());`,
          hints: [
            "Prepare uma variável `encontrada = null` (ou use `.find()` no JS).",
            "Compare os nomes ignorando maiúsculas/minúsculas.",
            "Trate os dois casos na saída: quando encontrou (mostra dados) e quando é `null`/`undefined` (mostra 'não encontrada').",
          ],
          commonMistake: "Esquecer de tratar o caso 'não encontrado', causando erro ao tentar ler propriedades de `null`/`undefined`.",
        },
        47: {
          conceptTitle: "Desafio: Filtro de Múltiplos Resultados",
          howItWorks:
            "Diferente da busca por 1 item, aqui vários carros podem ter a mesma cor. Percorra todos e adicione cada carro correspondente em uma lista de resultados (ou imprima todos).",
          syntaxExample: isJava
            ? `var filtrados = new ArrayList<Carro>();\nfor (Carro c : carros) {\n    if (c.getCor().equalsIgnoreCase(cor)) filtrados.add(c);\n}`
            : `const filtrados = carros.filter((c) => c.cor.toLowerCase() === cor.toLowerCase());`,
          hints: [
            "Crie a lista com carros de várias cores (incluindo cores repetidas).",
            "Filtre todos os carros cuja cor corresponda à cor buscada.",
            "Imprima os carros encontrados (e uma mensagem caso a lista fique vazia).",
          ],
          commonMistake: "Colocar `break` ou `return` no primeiro carro encontrado — isso ignora os outros carros da mesma cor!",
        },
        48: {
          conceptTitle: "Desafio: Validação de String (CPF Simples)",
          howItWorks:
            "Primeiro limpe caracteres como `.` e `-` usando `.replace(...)` / `.replaceAll(...)`, depois verifique se sobraram exatamente **11 dígitos numéricos** (e se não são todos repetidos).",
          syntaxExample: isJava
            ? `String limpo = cpf.replaceAll("\\\\D", "");\nboolean valido = limpo.length() == 11;`
            : `const limpo = cpf.replace(/\\D/g, "");\nconst valido = limpo.length === 11;`,
          hints: [
            "Remova pontos e traços da string do CPF para ficar só com os dígitos.",
            "Verifique se o tamanho final é exatamente `11` e se todos os caracteres são números.",
            "Retorne ou imprima se o CPF é válido ou inválido.",
          ],
          commonMistake: "Contar o tamanho com pontos e traços (`14` caracteres) sem limpar a máscara primeiro.",
        },
        49: {
          conceptTitle: "Desafio: Simulação em Rodadas",
          howItWorks:
            "Use um laço `for` representando as voltas/rodadas da corrida. Em cada rodada, acelere os carros e ao final compare quem atingiu maior velocidade ou distância.",
          syntaxExample: isJava
            ? `for (int volta = 1; volta <= 3; volta++) {\n    c1.acelerar(20);\n    c2.acelerar(25);\n}`
            : `for (let volta = 1; volta <= 3; volta++) {\n  c1.velocidade += 20;\n  c2.velocidade += 25;\n}`,
          hints: [
            "Crie dois carros e garanta que ambos estejam ligados antes da corrida.",
            "Faça um laço para simular as rodadas, atualizando a velocidade/posição de cada carro.",
            "Depois do laço, compare os dois carros e anuncie o vencedor (ou empate).",
          ],
          commonMistake: "Tentar acelerar os carros ainda desligados (caso a classe tenha validação de estado).",
        },
        50: {
          conceptTitle: "Desafio Final: Mini Cadastro Completo",
          howItWorks:
            "Estruture seu programa em etapas claras: 1) criar a lista de cadastros, 2) cadastrar registros, 3) listar todos, 4) buscar ou filtrar, e 5) exibir um resumo final.",
          syntaxExample: isJava
            ? `var cadastro = new ArrayList<Pessoa>();\ncadastro.add(new Pessoa("Ana", 24));\nSystem.out.println("Total cadastrados: " + cadastro.size());`
            : `const cadastro = [];\ncadastro.push({ nome: "Ana", idade: 24 });\nconsole.log("Total cadastrados:", cadastro.length);`,
          hints: [
            "Comece criando a lista vazia que vai armazenar os registros.",
            "Adicione os itens pedidos e crie funções/métodos pequenos para listar e buscar.",
            "Teste cada operação em sequência e imprima um resumo claro no console.",
          ],
          commonMistake: "Tentar escrever tudo de uma vez sem testar — faça primeiro o cadastro e a listagem, rode, e só depois adicione busca/filtro!",
        },
      };
      return challengeGuides[num] ?? null;
    }

    default:
      return null;
  }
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
  if (trackSlug === "java") return buildLogicGuide("java", exerciseNumber);
  if (trackSlug === "js") return buildLogicGuide("js", exerciseNumber);
  if (trackSlug === "html-css") return HTML_CSS_GUIDES[exerciseNumber] ?? null;
  if (trackSlug === "web") return WEB_GUIDES[exerciseNumber] ?? null;
  return null;
}
