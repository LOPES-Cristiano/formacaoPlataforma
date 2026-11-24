export type ErrorCategory =
  | "sintaxe"
  | "tipo"
  | "referencia"
  | "execucao"
  | "permissao";

export interface FriendlyErrorHint {
  title: string;
  explanation: string;
  tip: string;
  category: ErrorCategory;
}

function normalizeLanguage(language?: string): string {
  return (language ?? "").trim().toLowerCase();
}

/**
 * Traduz mensagens técnicas de stderr (Java, JavaScript/Node e Bash)
 * em explicações amigáveis em português com dicas acionáveis para iniciantes.
 */
export function translateSandboxError(
  stderr: string,
  language?: string
): FriendlyErrorHint | null {
  const text = (stderr ?? "").trim();
  if (!text) return null;

  const lang = normalizeLanguage(language);
  const isJava = lang === "java" || (!lang && /\.java:\d+|java\.lang\./i.test(text));
  const isJs =
    lang === "javascript" ||
    lang === "js" ||
    lang === "node" ||
    lang === "typescript" ||
    (!lang &&
      /(ReferenceError|TypeError|SyntaxError|RangeError|Cannot read properties)/i.test(text));
  const isBash =
    lang === "bash" ||
    lang === "sh" ||
    lang === "linux" ||
    (!lang &&
      /(command not found|Permission denied|No such file or directory)/i.test(text));
  const isSql =
    lang === "sql" ||
    lang === "mysql" ||
    lang === "postgresql" ||
    lang === "postgres" ||
    lang === "oracle" ||
    (!lang &&
      /(no such table|doesn't exist|relation ".*" does not exist|ORA-\d+|You have an error in your SQL syntax|syntax error at or near|ambiguous column|column reference .* is ambiguous|FOREIGN KEY constraint|violates foreign key|only_full_group_by|must appear in the GROUP BY|not a GROUP BY expression)/i.test(
        text
      ));

  // ---------- JAVA ----------
  if (isJava || /cannot find symbol|';' expected|NullPointerException|ArrayIndexOutOfBoundsException|incompatible types|should be declared in a file named/i.test(text)) {
    const publicClassMatch = text.match(
      /class\s+([A-Za-z0-9_$]+)\s+is\s+public,\s+should\s+be\s+declared\s+in\s+a\s+file\s+named\s+([A-Za-z0-9_$.]+)/i
    );
    if (publicClassMatch) {
      const className = publicClassMatch[1];
      const expectedFile = publicClassMatch[2];
      return {
        title: "Nome da classe pública não bate com o arquivo",
        explanation: `Em Java, uma classe declarada como \`public class ${className}\` precisa estar em um arquivo chamado \`${expectedFile}\` (respeitando maiúsculas e minúsculas).`,
        tip: "Mantenha o nome da classe igual ao esperado pelo exercício (geralmente `Main` ou o nome original do arquivo) ou remova o modificador `public` se for uma classe auxiliar.",
        category: "sintaxe",
      };
    }

    if (/cannot find symbol/i.test(text)) {
      const symMatch = text.match(/symbol:\s*(?:variable|method|class)\s+([A-Za-z0-9_$()]+)/i);
      const symbolName = symMatch?.[1];
      return {
        title: symbolName
          ? `Símbolo "${symbolName}" não encontrado`
          : "Variável, método ou classe não encontrado",
        explanation: symbolName
          ? `O compilador Java não reconheceu \`${symbolName}\`. Isso acontece quando há erro de digitação, diferença entre maiúsculas/minúsculas ou falta de declaração/import.`
          : "O compilador Java não encontrou uma variável, método ou classe que você tentou usar.",
        tip: "Verifique a grafia exata (Java diferencia `nome` de `Nome`), confira se a variável foi declarada antes do uso e se a classe (como `Scanner` ou `ArrayList`) foi importada no topo do arquivo.",
        category: "referencia",
      };
    }

    if (/';' expected/i.test(text)) {
      return {
        title: "Faltou um ponto e vírgula (;)",
        explanation:
          "Em Java, toda instrução precisa terminar com ponto e vírgula (`;`). O compilador encontrou o fim de uma linha ou outro comando antes de ver o `;`.",
        tip: "Olhe para a linha indicada no erro e também para a linha imediatamente acima — muitas vezes o `;` está faltando no final da instrução anterior.",
        category: "sintaxe",
      };
    }

    if (/NullPointerException/i.test(text)) {
      return {
        title: "Tentativa de usar um valor nulo (NullPointerException)",
        explanation:
          "Você tentou chamar um método ou acessar uma propriedade em uma variável que está `null` (sem nenhum objeto atribuído).",
        tip: "Antes de usar o objeto, inicialize-o com `new ...` ou verifique se ele é diferente de `null` com `if (variavel != null)`.",
        category: "execucao",
      };
    }

    if (/(ArrayIndexOutOfBoundsException|StringIndexOutOfBoundsException|IndexOutOfBoundsException)/i.test(text)) {
      return {
        title: "Índice fora dos limites do array ou lista",
        explanation:
          "O código tentou acessar uma posição que não existe. Em Java, os índices começam em `0` e vão até `tamanho - 1`.",
        tip: "Em laços `for`, use `i < array.length` (menor que) em vez de `i <= array.length` (menor ou igual), e evite índices negativos.",
        category: "execucao",
      };
    }

    if (/incompatible types/i.test(text)) {
      return {
        title: "Tipos incompatíveis",
        explanation:
          "Você tentou atribuir ou retornar um valor de um tipo diferente do que a variável ou método espera (por exemplo, guardar um `double` ou `String` dentro de um `int`).",
        tip: "Confira o tipo declarado na variável e converta o valor se necessário (ex.: `Integer.parseInt(texto)` para converter `String` em `int`, ou use `double` para números decimais).",
        category: "tipo",
      };
    }

    if (/reached end of file while parsing|'\}' expected/i.test(text)) {
      return {
        title: "Chave { } não fechada corretamente",
        explanation:
          "O arquivo terminou antes de todas as chaves abertas (`{`) serem fechadas com `}`.",
        tip: "Conte as chaves da classe e dos métodos (`main`, `if`, `for`) e garanta que cada `{` tenha seu par `}` correspondente.",
        category: "sintaxe",
      };
    }

    if (/ArithmeticException.*\/ by zero/i.test(text)) {
      return {
        title: "Divisão por zero",
        explanation:
          "O programa tentou dividir um número inteiro por `0`, o que não é permitido matematicamente e lança `ArithmeticException`.",
        tip: "Valide se o divisor é diferente de zero (`if (divisor != 0)`) antes de realizar a divisão.",
        category: "execucao",
      };
    }

    if (/variable\s+([A-Za-z0-9_$]+)\s+might not have been initialized/i.test(text)) {
      const varMatch = text.match(/variable\s+([A-Za-z0-9_$]+)\s+might not have been initialized/i);
      return {
        title: `Variável "${varMatch?.[1] ?? ""}" usada antes de receber valor`,
        explanation:
          "Variáveis locais em Java não recebem valor padrão automaticamente. Você precisa atribuir um valor inicial antes de lê-la.",
        tip: "Inicialize a variável na declaração (por exemplo: `int total = 0;` ou `String resultado = \"\";`).",
        category: "referencia",
      };
    }
  }

  // ---------- JAVASCRIPT / NODE ----------
  if (isJs) {
    if (/Cannot read properties of (undefined|null)/i.test(text)) {
      const propMatch = text.match(
        /Cannot read properties of (undefined|null)\s*\(reading\s+'([^']+)'\)/i
      );
      const targetVal = propMatch?.[1] ?? "undefined";
      const propName = propMatch?.[2];
      return {
        title: propName
          ? `Não é possível ler "${propName}" de ${targetVal}`
          : `Tentativa de ler propriedade de ${targetVal}`,
        explanation: propName
          ? `Você tentou acessar \`.${propName}\` em algo que está \`${targetVal}\`. Isso geralmente acontece quando um objeto ainda não existe, um índice de array não foi encontrado ou uma função não retornou valor.`
          : `Você tentou acessar uma propriedade ou método em um valor \`${targetVal}\`.`,
        tip: "Use `console.log()` na variável antes dessa linha para ver o que ela contém, ou utilize encadeamento opcional (`obj?.propriedade`) para evitar quebrar a execução.",
        category: "tipo",
      };
    }

    if (/ReferenceError/i.test(text)) {
      const refMatch = text.match(/ReferenceError:\s*([A-Za-z0-9_$]+)\s+is not defined/i);
      const ident = refMatch?.[1];
      return {
        title: ident
          ? `Variável ou função "${ident}" não foi definida`
          : "Erro de referência (ReferenceError)",
        explanation: ident
          ? `O JavaScript não encontrou \`${ident}\` no escopo atual. Pode ser um erro de digitação, diferença de maiúsculas/minúsculas ou uma variável criada dentro de outro bloco \`{ }\`.`
          : "Você tentou usar uma variável ou função que ainda não foi declarada neste escopo.",
        tip: "Declare a variável com `const` ou `let` antes de usá-la e confira se o nome está escrito exatamente igual em todos os lugares.",
        category: "referencia",
      };
    }

    if (/TypeError/i.test(text)) {
      if (/is not a function/i.test(text)) {
        const fnMatch = text.match(/TypeError:\s*([^\n]+?)\s+is not a function/i);
        return {
          title: fnMatch
            ? `"${fnMatch[1].trim()}" não é uma função`
            : "Tentativa de chamar algo que não é função",
          explanation:
            "Você usou parênteses `()` tentando executar como função um valor que é número, texto, array, objeto ou `undefined`.",
          tip: "Confira o nome do método (ex.: `.toLowerCase()` em vez de `.tolowercase()`) e verifique qual é o tipo real da variável com `typeof`.",
          category: "tipo",
        };
      }
      if (/Assignment to constant variable/i.test(text)) {
        return {
          title: "Não é possível reatribuir uma constante (const)",
          explanation:
            "Você declarou a variável usando `const` e depois tentou mudar o valor dela com `=`.",
          tip: "Se o valor da variável precisa mudar ao longo do programa (como um contador ou acumulador), declare-a com `let` em vez de `const`.",
          category: "tipo",
        };
      }
      return {
        title: "Erro de tipo (TypeError)",
        explanation:
          "Uma operação foi aplicada a um valor de tipo incompatível (por exemplo, chamar um método de array em um número ou acessar algo em `null`/`undefined`).",
        tip: "Use `console.log(typeof suaVariavel, suaVariavel)` antes da linha do erro para confirmar o tipo e o valor real recebido.",
        category: "tipo",
      };
    }

    if (/SyntaxError/i.test(text)) {
      return {
        title: "Erro de sintaxe (SyntaxError)",
        explanation:
          "O JavaScript não conseguiu entender a estrutura do seu código. Geralmente falta fechar um parêntese `)`, chave `}`, colchete `]`, aspas ou há uma vírgula fora do lugar.",
        tip: "Observe a linha indicada no erro (e a linha anterior) procurando pares de `()`, `{}` e aspas abertas sem fechamento.",
        category: "sintaxe",
      };
    }

    if (/RangeError/i.test(text)) {
      return {
        title: "Valor fora do intervalo permitido (RangeError)",
        explanation:
          "Uma função recebeu um número fora dos limites válidos ou ocorreu recursão infinita (`Maximum call stack size exceeded`).",
        tip: "Se você está usando uma função recursiva, garanta que existe uma condição de parada (`if`) alcançável em todas as chamadas.",
        category: "execucao",
      };
    }
  }

  // ---------- BASH / LINUX ----------
  if (isBash) {
    if (/command not found/i.test(text)) {
      const cmdMatch = text.match(/(?:^|\n)(?:[^:\n]+:\s*)?([A-Za-z0-9_.-]+):\s*command not found/i);
      const cmdName = cmdMatch?.[1];
      return {
        title: cmdName
          ? `Comando "${cmdName}" não encontrado`
          : "Comando não encontrado no terminal",
        explanation: cmdName
          ? `O shell não reconheceu o comando \`${cmdName}\`. Pode ser um erro de digitação, espaços extras ou um comando que não existe neste ambiente.`
          : "O terminal não reconheceu o comando digitado.",
        tip: "Revise a grafia em letras minúsculas (Linux diferencia `ls` de `LS`), confira se há espaço entre o comando e seus argumentos e verifique os comandos permitidos no enunciado.",
        category: "referencia",
      };
    }

    if (/Permission denied/i.test(text)) {
      return {
        title: "Permissão negada (Permission denied)",
        explanation:
          "Você tentou executar um script ou acessar/modificar um arquivo sem ter a permissão necessária (leitura `r`, escrita `w` ou execução `x`).",
        tip: "Para executar um script `.sh`, adicione permissão de execução com `chmod +x arquivo.sh` ou rode-o explicitamente com `bash arquivo.sh`.",
        category: "permissao",
      };
    }

    if (/No such file or directory/i.test(text)) {
      return {
        title: "Arquivo ou diretório não encontrado",
        explanation:
          "O caminho informado não existe na pasta atual ou tem alguma letra diferente (no Linux, `Dados.txt` e `dados.txt` são arquivos distintos).",
        tip: "Use `pwd` para ver em qual diretório você está e `ls -la` para listar exatamente os nomes dos arquivos e pastas disponíveis.",
        category: "referencia",
      };
    }

    if (/syntax error near unexpected token/i.test(text)) {
      return {
        title: "Erro de sintaxe no comando Bash",
        explanation:
          "O shell encontrou um caractere inesperado (como aspas não fechadas, `;` ou `if`/`for` sem `fi`/`done`).",
        tip: "Verifique se todas as aspas estão fechadas e se blocos `if ... then ... fi` e `for ... do ... done` têm espaços corretos ao redor de `[ ]`.",
        category: "sintaxe",
      };
    }
  }

  // ---------- SQL (MySQL / PostgreSQL / Oracle / SQLite) ----------
  if (isSql) {
    if (/(no such table|Table '[^']+' doesn't exist|relation "[^"]+" does not exist|ORA-00942)/i.test(text)) {
      const tableMatch = text.match(
        /(?:no such table:\s*([A-Za-z0-9_."]+)|Table '([^']+)' doesn't exist|relation "([^"]+)" does not exist)/i
      );
      const tableName = tableMatch?.[1] ?? tableMatch?.[2] ?? tableMatch?.[3];
      return {
        title: tableName
          ? `Tabela "${tableName}" não encontrada`
          : "Tabela não existe no banco de dados",
        explanation: tableName
          ? `O banco de dados não encontrou a tabela \`${tableName}\`. Isso acontece por erro de digitação, plural/singular trocado ou porque o comando \`CREATE TABLE\` ainda não foi executado.`
          : "A consulta faz referência a uma tabela que não existe no schema atual.",
        tip: "Confira exatamente o nome da tabela no enunciado (ex.: `clientes` vs `cliente`) e verifique se ela já foi criada antes do `SELECT` ou `INSERT`.",
        category: "referencia",
      };
    }

    if (/(ambiguous column|Column '[^']+' in .* is ambiguous|column reference "[^"]+" is ambiguous|ORA-00918)/i.test(text)) {
      const colMatch = text.match(
        /(?:ambiguous column name:\s*([A-Za-z0-9_]+)|Column '([^']+)'|column reference "([^"]+)")/i
      );
      const colName = colMatch?.[1] ?? colMatch?.[2] ?? colMatch?.[3];
      return {
        title: colName
          ? `Coluna "${colName}" é ambígua no JOIN`
          : "Coluna ambígua em consulta com JOIN",
        explanation: colName
          ? `Mais de uma tabela envolvida no \`JOIN\` possui uma coluna chamada \`${colName}\` (muito comum com \`id\` ou \`nome\`), então o banco não sabe de qual tabela ler.`
          : "Duas ou mais tabelas do `JOIN` possuem uma coluna com o mesmo nome e o banco não conseguiu decidir qual usar.",
        tip: "Sempre qualifique a coluna usando o apelido (alias) da tabela: por exemplo, `c.id` ou `p.nome` em vez de apenas `id` ou `nome`.",
        category: "referencia",
      };
    }

    if (/(FOREIGN KEY constraint|foreign key constraint fails|violates foreign key constraint|ORA-02291|ORA-02292)/i.test(text)) {
      return {
        title: "Violação de chave estrangeira (Foreign Key)",
        explanation:
          "Você tentou inserir um registro apontando para um ID pai que não existe, ou tentou excluir um registro pai que ainda possui registros filhos vinculados.",
        tip: "Na inserção, garanta que o registro referenciado já exista na tabela pai. Na exclusão, remova/atualize os registros filhos primeiro ou configure `ON DELETE CASCADE` quando fizer sentido.",
        category: "execucao",
      };
    }

    if (/(only_full_group_by|must appear in the GROUP BY clause|not a GROUP BY expression|ORA-00979)/i.test(text)) {
      return {
        title: "Coluna fora do GROUP BY",
        explanation:
          "Quando você usa funções de agregação (`COUNT`, `SUM`, `AVG`) com `GROUP BY`, toda coluna listada no `SELECT` precisa estar dentro de uma função de agregação ou listada no `GROUP BY`.",
        tip: "Adicione todas as colunas não agregadas do `SELECT` na cláusula `GROUP BY` (ex.: `SELECT departamento, COUNT(*) FROM funcionarios GROUP BY departamento`).",
        category: "sintaxe",
      };
    }

    if (/(no such column|Unknown column|column "[^"]+" does not exist|ORA-00904)/i.test(text)) {
      const colMatch = text.match(
        /(?:no such column:\s*([A-Za-z0-9_.]+)|Unknown column '([^']+)'|column "([^"]+)" does not exist)/i
      );
      const colName = colMatch?.[1] ?? colMatch?.[2] ?? colMatch?.[3];
      return {
        title: colName
          ? `Coluna "${colName}" não encontrada`
          : "Coluna inválida na consulta SQL",
        explanation: colName
          ? `O banco de dados não encontrou a coluna \`${colName}\` nas tabelas consultadas. Em SQL, textos literais devem usar aspas simples (\`'valor'\`), nunca aspas duplas.`
          : "Uma coluna mencionada na consulta não existe na tabela ou foi digitada com grafia incorreta.",
        tip: "Verifique o nome exato das colunas na definição da tabela e lembre-se de usar aspas simples (`'texto'`) para valores de texto no `WHERE`.",
        category: "referencia",
      };
    }

    if (/(UNIQUE constraint failed|Duplicate entry|violates unique constraint|ORA-00001)/i.test(text)) {
      return {
        title: "Registro duplicado (Chave Única / PRIMARY KEY)",
        explanation:
          "Você tentou inserir ou atualizar um valor que já existe em uma coluna protegida por `PRIMARY KEY` ou restrição `UNIQUE` (como `id`, `email` ou `cpf`).",
        tip: "Use um identificador ainda não cadastrado, deixe o auto-incremento gerar o ID automaticamente ou utilize `ON DUPLICATE KEY UPDATE` / `ON CONFLICT DO UPDATE` se quiser atualizar.",
        category: "execucao",
      };
    }

    if (/(You have an error in your SQL syntax|syntax error at or near|near "[^"]*": syntax error|SQL syntax|ORA-00933|ORA-00900|ORA-00923)/i.test(text)) {
      return {
        title: "Erro de sintaxe SQL",
        explanation:
          "O banco de dados não conseguiu interpretar a estrutura do comando SQL. Isso costuma ocorrer por falta de vírgula entre colunas, vírgula sobrando antes do `FROM`, palavra-chave fora de ordem ou aspas/parênteses abertos.",
        tip: "Confira a ordem padrão das cláusulas: `SELECT` → `FROM` → `JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → `LIMIT`, e verifique vírgulas e parênteses.",
        category: "sintaxe",
      };
    }
  }

  return null;
}
