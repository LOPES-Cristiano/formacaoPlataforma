import type * as Monaco from "monaco-editor";
import type { WorkspaceFile } from "@/components/FileExplorerTree";

let providersRegistered = false;
let getWorkspaceFiles: () => WorkspaceFile[] = () => [];

interface JavaClassSpec {
  name: string;
  pkg: string;
  doc: string;
}

const JAVA_STD_CLASSES: JavaClassSpec[] = [
  { name: "ArrayList", pkg: "java.util", doc: "Lista dinâmica redimensionável" },
  { name: "List", pkg: "java.util", doc: "Interface de lista ordenada" },
  { name: "LinkedList", pkg: "java.util", doc: "Lista duplamente encadeada" },
  { name: "HashMap", pkg: "java.util", doc: "Mapa chave-valor em tabela hash" },
  { name: "Map", pkg: "java.util", doc: "Interface de mapa chave-valor" },
  { name: "HashSet", pkg: "java.util", doc: "Conjunto sem elementos duplicados" },
  { name: "Set", pkg: "java.util", doc: "Interface de conjunto único" },
  { name: "Scanner", pkg: "java.util", doc: "Leitor de entrada de dados" },
  { name: "Arrays", pkg: "java.util", doc: "Utilitários para arrays (sort, asList, toString)" },
  { name: "Collections", pkg: "java.util", doc: "Utilitários para coleções (sort, reverse, max)" },
  { name: "Optional", pkg: "java.util", doc: "Container seguro para valores possivelmente nulos" },
  { name: "Objects", pkg: "java.util", doc: "Utilitários null-safe (equals, requireNonNull)" },
  { name: "Collectors", pkg: "java.util.stream", doc: "Coletores para Streams (toList, groupingBy, joining)" },
  { name: "Stream", pkg: "java.util.stream", doc: "Fluxo funcional de elementos" },
  { name: "LocalDate", pkg: "java.time", doc: "Data sem fuso horário (ano-mês-dia)" },
  { name: "LocalDateTime", pkg: "java.time", doc: "Data e hora sem fuso horário" },
  { name: "DateTimeFormatter", pkg: "java.time.format", doc: "Formatador e parser de datas" },
  { name: "BigDecimal", pkg: "java.math", doc: "Números decimais de precisão exata" },
  { name: "Path", pkg: "java.nio.file", doc: "Representação de caminho de arquivo" },
  { name: "Files", pkg: "java.nio.file", doc: "Operações de leitura/escrita em arquivos" },
];

const JAVA_MEMBER_COMPLETIONS: Record<
  string,
  { label: string; insertText: string; detail: string; isSnippet?: boolean }[]
> = {
  out: [
    { label: "println", insertText: "println(${1});", detail: "void println(x)", isSnippet: true },
    { label: "print", insertText: "print(${1});", detail: "void print(x)", isSnippet: true },
    { label: "printf", insertText: 'printf("${1:%s}%n", ${2});', detail: "PrintStream printf(fmt, args)", isSnippet: true },
  ],
  System: [
    { label: "out", insertText: "out", detail: "PrintStream (saída padrão)" },
    { label: "err", insertText: "err", detail: "PrintStream (erro padrão)" },
    { label: "currentTimeMillis", insertText: "currentTimeMillis()", detail: "long" },
  ],
  Math: [
    { label: "max", insertText: "max(${1:a}, ${2:b})", detail: "Maior entre dois valores", isSnippet: true },
    { label: "min", insertText: "min(${1:a}, ${2:b})", detail: "Menor entre dois valores", isSnippet: true },
    { label: "abs", insertText: "abs(${1:x})", detail: "Valor absoluto", isSnippet: true },
    { label: "pow", insertText: "pow(${1:base}, ${2:exp})", detail: "Potência (double)", isSnippet: true },
    { label: "sqrt", insertText: "sqrt(${1:x})", detail: "Raiz quadrada (double)", isSnippet: true },
    { label: "round", insertText: "round(${1:x})", detail: "Arredonda para inteiro", isSnippet: true },
    { label: "random", insertText: "random()", detail: "Número aleatório [0.0, 1.0)" },
  ],
  Collections: [
    { label: "sort", insertText: "sort(${1:lista});", detail: "Ordena lista in-place", isSnippet: true },
    { label: "reverse", insertText: "reverse(${1:lista});", detail: "Inverte a ordem da lista", isSnippet: true },
    { label: "max", insertText: "max(${1:colecao})", detail: "Maior elemento", isSnippet: true },
    { label: "min", insertText: "min(${1:colecao})", detail: "Menor elemento", isSnippet: true },
  ],
  Arrays: [
    { label: "asList", insertText: "asList(${1})", detail: "Converte array em List", isSnippet: true },
    { label: "sort", insertText: "sort(${1:array});", detail: "Ordena array", isSnippet: true },
    { label: "toString", insertText: "toString(${1:array})", detail: "Representação em texto", isSnippet: true },
  ],
  Collectors: [
    { label: "toList", insertText: "toList()", detail: "Coleta para List" },
    { label: "joining", insertText: 'joining("${1:, }")', detail: "Junta strings", isSnippet: true },
    { label: "groupingBy", insertText: "groupingBy(${1})", detail: "Agrupa por chave", isSnippet: true },
  ],
};

const JAVA_GENERAL_METHODS = [
  { label: "length", insertText: "length()", detail: "int (tamanho da String)" },
  { label: "size", insertText: "size()", detail: "int (tamanho da coleção)" },
  { label: "isEmpty", insertText: "isEmpty()", detail: "boolean" },
  { label: "isBlank", insertText: "isBlank()", detail: "boolean (vazio ou só espaços)" },
  { label: "equals", insertText: "equals(${1:outro})", detail: "boolean (compara conteúdo)", isSnippet: true },
  { label: "equalsIgnoreCase", insertText: "equalsIgnoreCase(${1:outro})", detail: "boolean (ignora maiúsculas)", isSnippet: true },
  { label: "toUpperCase", insertText: "toUpperCase()", detail: "String em maiúsculas" },
  { label: "toLowerCase", insertText: "toLowerCase()", detail: "String em minúsculas" },
  { label: "trim", insertText: "trim()", detail: "Remove espaços das pontas" },
  { label: "contains", insertText: "contains(${1:item})", detail: "boolean", isSnippet: true },
  { label: "replace", insertText: "replace(${1:alvo}, ${2:novo})", detail: "String substituída", isSnippet: true },
  { label: "replaceAll", insertText: 'replaceAll("${1:regex}", "${2:novo}")', detail: "Substitui por regex", isSnippet: true },
  { label: "split", insertText: 'split("${1:,}")', detail: "String[]", isSnippet: true },
  { label: "substring", insertText: "substring(${1:inicio}, ${2:fim})", detail: "Recorte de String", isSnippet: true },
  { label: "add", insertText: "add(${1:item});", detail: "Adiciona à coleção", isSnippet: true },
  { label: "get", insertText: "get(${1:indice})", detail: "Obtém elemento", isSnippet: true },
  { label: "remove", insertText: "remove(${1:item});", detail: "Remove elemento", isSnippet: true },
  { label: "put", insertText: "put(${1:chave}, ${2:valor});", detail: "Insere no Map", isSnippet: true },
  { label: "getOrDefault", insertText: "getOrDefault(${1:chave}, ${2:padrao})", detail: "Busca com fallback", isSnippet: true },
  { label: "stream", insertText: "stream()", detail: "Abre Stream" },
  { label: "filter", insertText: "filter(${1:x} -> ${2:condicao})", detail: "Filtra elementos", isSnippet: true },
  { label: "map", insertText: "map(${1:x} -> ${2:transform})", detail: "Transforma elementos", isSnippet: true },
  { label: "sorted", insertText: "sorted()", detail: "Ordena stream" },
  { label: "forEach", insertText: "forEach(${1:x} -> ${2:System.out.println(x)});", detail: "Itera cada item", isSnippet: true },
  { label: "toList", insertText: "toList()", detail: "List imutável (Java 16+)" },
];

function findImportInsertLine(model: Monaco.editor.ITextModel): number {
  const lineCount = model.getLineCount();
  let lastImportLine = 0;
  let packageLine = 0;

  for (let i = 1; i <= Math.min(lineCount, 60); i++) {
    const trimmed = model.getLineContent(i).trim();
    if (trimmed.startsWith("package ")) {
      packageLine = i;
    } else if (trimmed.startsWith("import ")) {
      lastImportLine = i;
    }
  }

  if (lastImportLine > 0) return lastImportLine + 1;
  if (packageLine > 0) return packageLine + 1;
  return 1;
}

function hasImport(model: Monaco.editor.ITextModel, fqn: string): boolean {
  const text = model.getValue();
  const pkg = fqn.slice(0, fqn.lastIndexOf("."));
  return text.includes(`import ${fqn};`) || text.includes(`import ${pkg}.*;`);
}

function buildWorkspaceJavaClasses(currentPath: string): {
  classes: JavaClassSpec[];
  methodsByClass: Record<string, { label: string; insertText: string; detail: string }[]>;
} {
  const classes: JavaClassSpec[] = [];
  const methodsByClass: Record<string, { label: string; insertText: string; detail: string }[]> = {};

  for (const file of getWorkspaceFiles()) {
    if (file.readOnly || !file.path.endsWith(".java") || file.path === currentPath) continue;
    const pkgMatch = file.content.match(/^\s*package\s+([\w.]+)\s*;/m);
    const pkg = pkgMatch?.[1] ?? "";
    const classRegex = /(?:public\s+)?(?:class|record|interface|enum)\s+(\w+)/g;
    let cm: RegExpExecArray | null;
    while ((cm = classRegex.exec(file.content)) !== null) {
      const clsName = cm[1];
      classes.push({
        name: clsName,
        pkg,
        doc: `Classe do projeto (${file.path})`,
      });

      const methodList: { label: string; insertText: string; detail: string }[] = [];
      const methodRegex = /public\s+(?:static\s+)?([\w<>\[\]]+)\s+(\w+)\s*\(([^)]*)\)/g;
      let mm: RegExpExecArray | null;
      while ((mm = methodRegex.exec(file.content)) !== null) {
        const ret = mm[1];
        const mName = mm[2];
        const params = mm[3].trim();
        if (mName === clsName) continue;
        methodList.push({
          label: mName,
          insertText: params ? `${mName}($1)` : `${mName}()`,
          detail: `${ret} ${mName}(${params})`,
        });
      }
      methodsByClass[clsName] = methodList;
    }
  }

  return { classes, methodsByClass };
}

export function registerMonacoLanguageEnhancements(
  monaco: typeof Monaco,
  filesGetter: () => WorkspaceFile[]
) {
  getWorkspaceFiles = filesGetter;

  if (providersRegistered) return;
  providersRegistered = true;

  // 1. Configura IntelliSense multi-arquivo para JavaScript
  const tsLang =
    (monaco as unknown as { typescript?: Record<string, unknown> }).typescript ??
    (monaco.languages as unknown as { typescript?: Record<string, unknown> }).typescript;
  const tsDefaults = tsLang?.javascriptDefaults as
    | {
        setCompilerOptions: (opts: Record<string, unknown>) => void;
        setDiagnosticsOptions: (opts: Record<string, unknown>) => void;
      }
    | undefined;
  if (tsDefaults) {
    tsDefaults.setCompilerOptions({
      target: 9, // ES2022
      allowNonTsExtensions: true,
      allowJs: true,
      moduleResolution: 2, // NodeJs
      module: 1, // CommonJS
      noEmit: true,
    });
    tsDefaults.setDiagnosticsOptions({
      noSemanticValidation: false,
      noSyntaxValidation: false,
    });
  }

  // 2. Provedor de Autocomplete, Snippets e Auto-Import para Java
  monaco.languages.registerCompletionItemProvider("java", {
    triggerCharacters: ["."],
    provideCompletionItems(model, position) {
      const word = model.getWordUntilPosition(position);
      const range: Monaco.IRange = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const linePrefix = model.getLineContent(position.lineNumber).slice(0, position.column - 1);
      const currentPath = model.uri.path.replace(/^\/+/, "");
      const { classes: workspaceClasses, methodsByClass } = buildWorkspaceJavaClasses(currentPath);

      // Caso 1: após ponto (ex: System.out., lista., pessoa.)
      const dotMatch = linePrefix.match(/([\w]+)\.\s*(\w*)$/);
      if (dotMatch) {
        const receiver = dotMatch[1];
        const specific = JAVA_MEMBER_COMPLETIONS[receiver];
        const suggestions: Monaco.languages.CompletionItem[] = [];

        if (specific) {
          for (const item of specific) {
            suggestions.push({
              label: item.label,
              kind: monaco.languages.CompletionItemKind.Method,
              insertText: item.insertText,
              insertTextRules: item.isSnippet
                ? monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                : undefined,
              detail: item.detail,
              range,
            });
          }
          return { suggestions };
        }

        // Métodos de classes do próprio workspace
        for (const [cls, methods] of Object.entries(methodsByClass)) {
          if (receiver.toLowerCase().includes(cls.toLowerCase()) || receiver === cls) {
            for (const m of methods) {
              suggestions.push({
                label: m.label,
                kind: monaco.languages.CompletionItemKind.Method,
                insertText: m.insertText,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                detail: `${cls} · ${m.detail}`,
                range,
              });
            }
          }
        }

        for (const gm of JAVA_GENERAL_METHODS) {
          suggestions.push({
            label: gm.label,
            kind: monaco.languages.CompletionItemKind.Method,
            insertText: gm.insertText,
            insertTextRules: gm.isSnippet
              ? monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
              : undefined,
            detail: gm.detail,
            range,
          });
        }

        return { suggestions };
      }

      // Caso 2: digitando `import ...`
      if (/^\s*import\s+[\w.]*$/.test(linePrefix)) {
        const allSpecs = [...workspaceClasses.filter((c) => c.pkg), ...JAVA_STD_CLASSES];
        return {
          suggestions: allSpecs.map((spec) => ({
            label: `${spec.pkg}.${spec.name}`,
            kind: monaco.languages.CompletionItemKind.Module,
            insertText: `${spec.pkg}.${spec.name};`,
            detail: spec.doc,
            range,
          })),
        };
      }

      const suggestions: Monaco.languages.CompletionItem[] = [];
      const importLine = findImportInsertLine(model);

      // Auto-import para classes da biblioteca padrão + classes do workspace
      const allImportables = [...workspaceClasses, ...JAVA_STD_CLASSES];
      for (const spec of allImportables) {
        const fqn = spec.pkg ? `${spec.pkg}.${spec.name}` : spec.name;
        const needsImport = Boolean(spec.pkg) && !hasImport(model, fqn);

        suggestions.push({
          label: spec.name,
          kind: monaco.languages.CompletionItemKind.Class,
          insertText: spec.name,
          detail: spec.pkg ? `${spec.pkg} (auto-import)` : spec.doc,
          documentation: spec.doc,
          additionalTextEdits: needsImport
            ? [
                {
                  range: {
                    startLineNumber: importLine,
                    startColumn: 1,
                    endLineNumber: importLine,
                    endColumn: 1,
                  },
                  text: `import ${fqn};\n`,
                },
              ]
            : undefined,
          range,
        });
      }

      // Snippets produtivos para Java
      const javaSnippets = [
        {
          label: "sout",
          insertText: 'System.out.println(${1});',
          detail: "Imprime linha no console",
        },
        {
          label: "souf",
          insertText: 'System.out.printf("${1:%s}%n", ${2});',
          detail: "Imprime texto formatado",
        },
        {
          label: "psvm",
          insertText: "public static void main(String[] args) {\n    ${1}\n}",
          detail: "Método principal main",
        },
        {
          label: "fori",
          insertText: "for (int ${1:i} = 0; ${1:i} < ${2:10}; ${1:i}++) {\n    ${3}\n}",
          detail: "Laço for com índice",
        },
        {
          label: "foreach",
          insertText: "for (${1:var} ${2:item} : ${3:lista}) {\n    ${4}\n}",
          detail: "Laço enhanced for",
        },
        {
          label: "ifelse",
          insertText: "if (${1:condicao}) {\n    ${2}\n} else {\n    ${3}\n}",
          detail: "Bloco if / else",
        },
        {
          label: "trycatch",
          insertText: "try {\n    ${1}\n} catch (Exception ${2:e}) {\n    ${3:e.printStackTrace();}\n}",
          detail: "Tratamento de exceção try/catch",
        },
        {
          label: "record",
          insertText: "public record ${1:Nome}(${2:String campo}) {}",
          detail: "Java Record imutável",
        },
      ];

      for (const sn of javaSnippets) {
        suggestions.push({
          label: sn.label,
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: sn.insertText,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          detail: sn.detail,
          range,
        });
      }

      return { suggestions };
    },
  });

  // 3. Snippets extras para JavaScript
  monaco.languages.registerCompletionItemProvider("javascript", {
    provideCompletionItems(model, position) {
      const word = model.getWordUntilPosition(position);
      const range: Monaco.IRange = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const jsSnippets = [
        { label: "clg", insertText: "console.log(${1});", detail: "console.log(...)" },
        { label: "forof", insertText: "for (const ${1:item} of ${2:lista}) {\n  ${3}\n}", detail: "Laço for...of" },
        { label: "afn", insertText: "const ${1:nome} = (${2:params}) => {\n  ${3}\n};", detail: "Arrow function" },
        { label: "trycatch", insertText: "try {\n  ${1}\n} catch (err) {\n  ${2:console.error(err);}\n}", detail: "Bloco try / catch" },
        {
          label: "fetchasync",
          insertText: 'const res = await fetch(${1:url});\nif (!res.ok) throw new Error("HTTP " + res.status);\nconst dados = await res.json();',
          detail: "Fetch API com async/await",
        },
      ];

      return {
        suggestions: jsSnippets.map((s) => ({
          label: s.label,
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: s.insertText,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          detail: s.detail,
          range,
        })),
      };
    },
  });

  // 4. Autocomplete de comandos Linux/Bash
  monaco.languages.registerCompletionItemProvider("shell", {
    provideCompletionItems(model, position) {
      const word = model.getWordUntilPosition(position);
      const range: Monaco.IRange = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };

      const bashCommands = [
        { label: "echo", insertText: 'echo "${1:mensagem}"', detail: "Imprime texto no terminal" },
        { label: "pwd", insertText: "pwd", detail: "Exibe o diretório atual" },
        { label: "ls", insertText: "ls -la", detail: "Lista arquivos e permissões" },
        { label: "cd", insertText: "cd ${1:pasta}", detail: "Muda de diretório" },
        { label: "mkdir", insertText: "mkdir -p ${1:pasta}", detail: "Cria diretório(s)" },
        { label: "touch", insertText: "touch ${1:arquivo}", detail: "Cria arquivo vazio" },
        { label: "cat", insertText: "cat ${1:arquivo}", detail: "Exibe conteúdo de arquivo" },
        { label: "grep", insertText: 'grep -rnE "${1:padrao}" ${2:.}', detail: "Busca padrão em arquivos" },
        { label: "sed", insertText: "sed 's/${1:de}/${2:para}/g' ${3:arquivo}", detail: "Substitui texto em fluxo/arquivo" },
        { label: "awk", insertText: "awk '{print $${1:1}}' ${2:arquivo}", detail: "Extrai/processa colunas" },
        { label: "sort", insertText: "sort", detail: "Ordena linhas" },
        { label: "uniq", insertText: "uniq -c", detail: "Remove/conta linhas duplicadas adjacentes" },
        { label: "wc", insertText: "wc -l", detail: "Conta linhas/palavras" },
        { label: "chmod", insertText: "chmod ${1:755} ${2:arquivo}", detail: "Altera permissões" },
      ];

      return {
        suggestions: bashCommands.map((c) => ({
          label: c.label,
          kind: monaco.languages.CompletionItemKind.Function,
          insertText: c.insertText,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          detail: c.detail,
          range,
        })),
      };
    },
  });
}

/**
 * Sincroniza arquivos editáveis do workspace como Models no Monaco para que
 * imports entre arquivos JS/TS e navegação funcionem sem recriar o editor.
 */
export function syncWorkspaceMonacoModels(
  monaco: typeof Monaco,
  files: WorkspaceFile[],
  activePath?: string
) {
  const activeUris = new Set<string>();
  const normalizedActive = activePath?.replace(/^\/+/, "");

  for (const f of files) {
    if (f.readOnly) continue;
    const cleanPath = f.path.replace(/^\/+/, "");
    const uri = monaco.Uri.parse(`file:///${cleanPath}`);
    activeUris.add(uri.toString());

    const existing = monaco.editor.getModel(uri);
    if (existing) {
      // Não sobrescreve o model ativo enquanto o usuário digita (preserva posição do cursor)
      if (cleanPath !== normalizedActive && existing.getValue() !== f.content) {
        existing.setValue(f.content);
      }
    } else {
      monaco.editor.createModel(f.content, undefined, uri);
    }
  }

  // Remove models de arquivos temporários excluídos (preservando o ativo)
  for (const model of monaco.editor.getModels()) {
    const uriStr = model.uri.toString();
    if (uriStr.startsWith("file:///") && !activeUris.has(uriStr)) {
      model.dispose();
    }
  }
}
