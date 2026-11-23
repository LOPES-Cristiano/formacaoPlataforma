export type ChallengeCategory = "fixacao" | "complete" | "erro";
export type ChallengeTrack = "java" | "js" | "html-css" | "web";

export interface ChallengeItem {
  id: string;
  category: ChallengeCategory;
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
    track: "java",
    title: "Comparação de Strings",
    prompt: "Qual é a forma correta de comparar o conteúdo de duas `String` em Java?",
    options: ["str1 == str2", "str1.equals(str2)", "str1 === str2"],
    correctIndex: 1,
    explanation: "Em Java, `==` compara referências de memória. Para comparar o texto, use `.equals()`.",
    xp: 10,
  },
  {
    id: "fix-js-1",
    category: "fixacao",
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
    id: "comp-js-1",
    category: "complete",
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
    xp: 20,
  },
  {
    id: "err-java-2",
    category: "erro",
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
    xp: 20,
  },
  {
    id: "err-js-1",
    category: "erro",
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
];
