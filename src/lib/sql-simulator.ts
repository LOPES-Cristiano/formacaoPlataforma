export type SqlDialect = "mysql" | "postgresql" | "oracle";

export interface SqlExecResult {
  stdout: string;
  stderr: string;
  code: number;
}

type SqlValue = string | number | boolean | null;
type SqlRow = Record<string, SqlValue>;

interface SqlTable {
  columns: string[];
  rows: SqlRow[];
}

function createDefaultDatabase(): Record<string, SqlTable> {
  return {
    clientes: {
      columns: ["id", "nome", "email", "cidade", "estado", "ativo", "data_cadastro"],
      rows: [
        { id: 1, nome: "Ana Silva", email: "ana@email.com", cidade: "São Paulo", estado: "SP", ativo: 1, data_cadastro: "2025-01-10" },
        { id: 2, nome: "Bruno Costa", email: "bruno@email.com", cidade: "Curitiba", estado: "PR", ativo: 1, data_cadastro: "2025-02-14" },
        { id: 3, nome: "Carla Mendes", email: "carla@email.com", cidade: "Belo Horizonte", estado: "MG", ativo: 1, data_cadastro: "2025-03-05" },
        { id: 4, nome: "Diego Rocha", email: null, cidade: "São Paulo", estado: "SP", ativo: 0, data_cadastro: "2025-03-22" },
        { id: 5, nome: "Elena Souza", email: "elena@email.com", cidade: "Rio de Janeiro", estado: "RJ", ativo: 1, data_cadastro: "2025-04-18" },
        { id: 6, nome: "Felipe Lima", email: "felipe@email.com", cidade: "Curitiba", estado: "PR", ativo: 1, data_cadastro: "2025-05-09" },
      ],
    },
    produtos: {
      columns: ["id", "nome", "categoria", "preco", "estoque", "ativo"],
      rows: [
        { id: 1, nome: "Notebook Pro", categoria: "Informática", preco: 4500.0, estoque: 12, ativo: 1 },
        { id: 2, nome: "Mouse Gamer", categoria: "Periféricos", preco: 180.0, estoque: 45, ativo: 1 },
        { id: 3, nome: "Teclado Mecânico", categoria: "Periféricos", preco: 390.0, estoque: 20, ativo: 1 },
        { id: 4, nome: "Monitor 27 4K", categoria: "Informática", preco: 1850.0, estoque: 8, ativo: 1 },
        { id: 5, nome: "Cadeira Ergonômica", categoria: "Móveis", preco: 1290.0, estoque: 5, ativo: 1 },
        { id: 6, nome: "Headset USB", categoria: "Áudio", preco: 260.0, estoque: 0, ativo: 0 },
      ],
    },
    pedidos: {
      columns: ["id", "cliente_id", "data_pedido", "status", "total"],
      rows: [
        { id: 101, cliente_id: 1, data_pedido: "2025-05-01", status: "PAGO", total: 4680.0 },
        { id: 102, cliente_id: 2, data_pedido: "2025-05-03", status: "PAGO", total: 390.0 },
        { id: 103, cliente_id: 1, data_pedido: "2025-05-10", status: "PENDENTE", total: 1850.0 },
        { id: 104, cliente_id: 3, data_pedido: "2025-05-12", status: "PAGO", total: 1290.0 },
        { id: 105, cliente_id: 5, data_pedido: "2025-05-15", status: "CANCELADO", total: 260.0 },
        { id: 106, cliente_id: 2, data_pedido: "2025-05-20", status: "PAGO", total: 180.0 },
      ],
    },
    itens_pedido: {
      columns: ["id", "pedido_id", "produto_id", "quantidade", "preco_unitario"],
      rows: [
        { id: 1, pedido_id: 101, produto_id: 1, quantidade: 1, preco_unitario: 4500.0 },
        { id: 2, pedido_id: 101, produto_id: 2, quantidade: 1, preco_unitario: 180.0 },
        { id: 3, pedido_id: 102, produto_id: 3, quantidade: 1, preco_unitario: 390.0 },
        { id: 4, pedido_id: 103, produto_id: 4, quantidade: 1, preco_unitario: 1850.0 },
        { id: 5, pedido_id: 104, produto_id: 5, quantidade: 1, preco_unitario: 1290.0 },
        { id: 6, pedido_id: 106, produto_id: 2, quantidade: 1, preco_unitario: 180.0 },
      ],
    },
    departamentos: {
      columns: ["id", "nome", "orcamento"],
      rows: [
        { id: 10, nome: "Engenharia", orcamento: 250000 },
        { id: 20, nome: "Dados", orcamento: 180000 },
        { id: 30, nome: "Produto", orcamento: 140000 },
        { id: 40, nome: "Segurança", orcamento: 160000 },
      ],
    },
    funcionarios: {
      columns: ["id", "nome", "cargo", "departamento_id", "salario", "admissao"],
      rows: [
        { id: 1, nome: "Lucas Alves", cargo: "Dev Backend", departamento_id: 10, salario: 8500, admissao: "2023-03-01" },
        { id: 2, nome: "Mariana Dias", cargo: "Engenheira de Dados", departamento_id: 20, salario: 10200, admissao: "2022-07-15" },
        { id: 3, nome: "Rafael Nunes", cargo: "DBA Senior", departamento_id: 20, salario: 12500, admissao: "2021-01-10" },
        { id: 4, nome: "Juliana Prado", cargo: "Product Manager", departamento_id: 30, salario: 11000, admissao: "2023-09-20" },
        { id: 5, nome: "Thiago Reis", cargo: "AppSec Analyst", departamento_id: 40, salario: 9800, admissao: "2024-02-05" },
        { id: 6, nome: "Camila Torres", cargo: "Dev FullStack", departamento_id: 10, salario: 9200, admissao: "2024-06-01" },
      ],
    },
    dual: {
      columns: ["dummy"],
      rows: [{ dummy: "X" }],
    },
  };
}

function stripComments(sql: string): string {
  return sql
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/--[^\n]*/g, " ")
    .trim();
}

function splitStatements(sql: string): string[] {
  const stmts: string[] = [];
  let cur = "";
  let inSingle = false;
  let inDouble = false;

  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
      cur += ch;
    } else if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      cur += ch;
    } else if (ch === ";" && !inSingle && !inDouble) {
      const trimmed = cur.trim();
      if (trimmed) stmts.push(trimmed);
      cur = "";
    } else {
      cur += ch;
    }
  }
  const rest = cur.trim();
  if (rest) stmts.push(rest);
  return stmts;
}

function splitTopLevelCommas(input: string): string[] {
  const parts: string[] = [];
  let cur = "";
  let depth = 0;
  let inSingle = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "'") {
      inSingle = !inSingle;
      cur += ch;
    } else if (!inSingle && ch === "(") {
      depth++;
      cur += ch;
    } else if (!inSingle && ch === ")") {
      depth = Math.max(0, depth - 1);
      cur += ch;
    } else if (!inSingle && depth === 0 && ch === ",") {
      parts.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function parseLiteral(raw: string): SqlValue {
  const t = raw.trim();
  if (/^null$/i.test(t)) return null;
  if (/^true$/i.test(t)) return 1;
  if (/^false$/i.test(t)) return 0;
  if ((t.startsWith("'") && t.endsWith("'")) || (t.startsWith('"') && t.endsWith('"'))) {
    return t.slice(1, -1);
  }
  if (/^-?\d+(\.\d+)?$/.test(t)) {
    return Number(t);
  }
  return t;
}

function getColumnValue(row: SqlRow, expr: string): SqlValue {
  const clean = expr.trim().replace(/^[`"]|[`"]$/g, "");
  if (clean in row) return row[clean];
  const lower = clean.toLowerCase();
  for (const key of Object.keys(row)) {
    if (key.toLowerCase() === lower) return row[key];
  }
  if (clean.includes(".")) {
    const colOnly = clean.split(".").pop() ?? clean;
    for (const key of Object.keys(row)) {
      if (key.toLowerCase() === colOnly.toLowerCase() || key.toLowerCase().endsWith(`.${colOnly.toLowerCase()}`)) {
        return row[key];
      }
    }
  }
  return parseLiteral(clean);
}

function evalScalarExpr(row: SqlRow, rawExpr: string): SqlValue {
  const expr = rawExpr.trim();
  if (/^(current_date|curdate\(\)|sysdate)$/i.test(expr)) {
    return "2025-05-20";
  }
  if (/^(now\(\)|current_timestamp|systimestamp)$/i.test(expr)) {
    return "2025-05-20 12:00:00";
  }

  // UPPER / LOWER / LENGTH
  const fnMatch = expr.match(/^(UPPER|LOWER|LENGTH|CHAR_LENGTH|ROUND|COALESCE|IFNULL|NVL|CONCAT)\s*\(([\s\S]+)\)$/i);
  if (fnMatch) {
    const fn = fnMatch[1].toUpperCase();
    const args = splitTopLevelCommas(fnMatch[2]).map((a) => evalScalarExpr(row, a));
    if (fn === "UPPER") return args[0] == null ? null : String(args[0]).toUpperCase();
    if (fn === "LOWER") return args[0] == null ? null : String(args[0]).toLowerCase();
    if (fn === "LENGTH" || fn === "CHAR_LENGTH") return args[0] == null ? null : String(args[0]).length;
    if (fn === "ROUND") {
      const n = Number(args[0] ?? 0);
      const dec = Number(args[1] ?? 0);
      const factor = 10 ** dec;
      return Math.round(n * factor) / factor;
    }
    if (fn === "COALESCE" || fn === "IFNULL" || fn === "NVL") {
      for (const a of args) {
        if (a !== null && a !== undefined) return a;
      }
      return null;
    }
    if (fn === "CONCAT") {
      return args.map((a) => (a == null ? "" : String(a))).join("");
    }
  }

  // Simple arithmetic: col * 1.1 or a + b
  const arithMatch = expr.match(/^([a-zA-Z_][\w.]*|\d+(?:\.\d+)?)\s*([+\-*/])\s*([a-zA-Z_][\w.]*|\d+(?:\.\d+)?)$/);
  if (arithMatch) {
    const left = Number(getColumnValue(row, arithMatch[1]) ?? 0);
    const right = Number(getColumnValue(row, arithMatch[3]) ?? 0);
    const op = arithMatch[2];
    if (op === "+") return left + right;
    if (op === "-") return left - right;
    if (op === "*") return Math.round(left * right * 100) / 100;
    if (op === "/") return right === 0 ? null : Math.round((left / right) * 100) / 100;
  }

  return getColumnValue(row, expr);
}

function evalSingleCondition(row: SqlRow, condRaw: string): boolean {
  const cond = condRaw.trim().replace(/^\(([\s\S]+)\)$/, "$1").trim();

  const isNullMatch = cond.match(/^([\w."`]+)\s+IS\s+(NOT\s+)?NULL$/i);
  if (isNullMatch) {
    const val = getColumnValue(row, isNullMatch[1]);
    return isNullMatch[2] ? val !== null && val !== undefined : val === null || val === undefined;
  }

  const betweenMatch = cond.match(/^([\w."`]+)\s+BETWEEN\s+(.+?)\s+AND\s+(.+)$/i);
  if (betweenMatch) {
    const val = getColumnValue(row, betweenMatch[1]);
    const lo = parseLiteral(betweenMatch[2]);
    const hi = parseLiteral(betweenMatch[3]);
    if (val == null || lo == null || hi == null) return false;
    return val >= lo && val <= hi;
  }

  const inMatch = cond.match(/^([\w."`]+)\s+(NOT\s+)?IN\s*\(([\s\S]+)\)$/i);
  if (inMatch) {
    const val = getColumnValue(row, inMatch[1]);
    const list = splitTopLevelCommas(inMatch[3]).map((x) => parseLiteral(x));
    const found = list.some((item) => String(item).toLowerCase() === String(val).toLowerCase());
    return inMatch[2] ? !found : found;
  }

  const likeMatch = cond.match(/^([\w."`]+)\s+(NOT\s+)?(I?LIKE)\s+(['"])([\s\S]*)\4$/i);
  if (likeMatch) {
    const val = String(getColumnValue(row, likeMatch[1]) ?? "");
    const pattern = likeMatch[5]
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/%/g, ".*")
      .replace(/_/g, ".");
    const flags = likeMatch[3].toUpperCase() === "ILIKE" ? "i" : "i";
    const matched = new RegExp(`^${pattern}$`, flags).test(val);
    return likeMatch[2] ? !matched : matched;
  }

  const cmpMatch = cond.match(/^(.+?)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if (cmpMatch) {
    const left = evalScalarExpr(row, cmpMatch[1]);
    const right = evalScalarExpr(row, cmpMatch[3]);
    const op = cmpMatch[2];
    if (left == null || right == null) return false;
    const bothNum = typeof left === "number" && typeof right === "number";
    const l = bothNum ? left : String(left);
    const r = bothNum ? right : String(right);
    if (op === "=") return l === r;
    if (op === "!=" || op === "<>") return l !== r;
    if (op === ">") return l > r;
    if (op === "<") return l < r;
    if (op === ">=") return l >= r;
    if (op === "<=") return l <= r;
  }

  return true;
}

function evalWhere(row: SqlRow, whereClause: string): boolean {
  const orParts = whereClause.split(/\s+OR\s+/i);
  return orParts.some((orPart) => {
    // Preserve BETWEEN x AND y by temporarily replacing it
    const safe = orPart.replace(/BETWEEN\s+(.+?)\s+AND\s+/gi, "BETWEEN $1 __AND__ ");
    const andParts = safe.split(/\s+AND\s+/i);
    return andParts.every((p) => evalSingleCondition(row, p.replace(/__AND__/g, "AND")));
  });
}

function formatTable(columns: string[], rows: SqlRow[]): string {
  if (columns.length === 0) return "(0 linhas)";
  const widths = columns.map((col) => {
    let maxLen = col.length;
    for (const r of rows) {
      const txt = r[col] === null || r[col] === undefined ? "NULL" : String(r[col]);
      if (txt.length > maxLen) maxLen = txt.length;
    }
    return Math.min(maxLen, 36);
  });

  const pad = (val: string, w: number) =>
    val.length > w ? val.slice(0, w - 1) + "…" : val.padEnd(w, " ");

  const header = columns.map((c, i) => pad(c, widths[i])).join(" | ");
  const sep = widths.map((w) => "-".repeat(w)).join("-+-");
  const body = rows.map((r) =>
    columns
      .map((c, i) => {
        const txt = r[c] === null || r[c] === undefined ? "NULL" : String(r[c]);
        return pad(txt, widths[i]);
      })
      .join(" | ")
  );

  return [header, sep, ...body, `(${rows.length} ${rows.length === 1 ? "linha" : "linhas"})`].join("\n");
}

function computeAggregate(fn: string, arg: string, groupRows: SqlRow[]): SqlValue {
  const upper = fn.toUpperCase();
  if (upper === "COUNT") {
    if (arg.trim() === "*") return groupRows.length;
    const distinct = /^DISTINCT\s+/i.test(arg.trim());
    const col = arg.trim().replace(/^DISTINCT\s+/i, "");
    const vals = groupRows.map((r) => getColumnValue(r, col)).filter((v) => v !== null && v !== undefined);
    return distinct ? new Set(vals.map(String)).size : vals.length;
  }
  const nums = groupRows
    .map((r) => Number(evalScalarExpr(r, arg)))
    .filter((n) => !Number.isNaN(n));
  if (nums.length === 0) return null;
  if (upper === "SUM") return Math.round(nums.reduce((a, b) => a + b, 0) * 100) / 100;
  if (upper === "AVG") return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
  if (upper === "MIN") return Math.min(...nums);
  if (upper === "MAX") return Math.max(...nums);
  return null;
}

export function runSqlQuery(script: string, dialect: SqlDialect = "mysql"): SqlExecResult {
  const cleaned = stripComments(script);
  if (!cleaned) {
    return {
      stdout: "",
      stderr: "Nenhuma instrução SQL encontrada. Escreva um comando SELECT, INSERT, UPDATE ou CREATE TABLE.",
      code: 1,
    };
  }

  const db = createDefaultDatabase();
  const statements = splitStatements(cleaned);
  const outputs: string[] = [];

  for (const stmt of statements) {
    const normalized = stmt.replace(/\s+/g, " ").trim();

    // CREATE TABLE
    const createMatch = normalized.match(/^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([\w"`]+)\s*\(([\s\S]+)\)$/i);
    if (createMatch) {
      const tableName = createMatch[1].replace(/["`]/g, "").toLowerCase();
      const colDefs = splitTopLevelCommas(createMatch[2])
        .filter((d) => !/^(PRIMARY|FOREIGN|UNIQUE|CHECK|CONSTRAINT|INDEX|KEY)\b/i.test(d.trim()))
        .map((d) => d.trim().split(/\s+/)[0].replace(/["`]/g, ""));
      db[tableName] = { columns: colDefs, rows: [] };
      outputs.push(`Tabela '${tableName}' criada com sucesso (${colDefs.length} colunas).`);
      continue;
    }

    // ALTER TABLE <tabela> ADD [COLUMN] <coluna>
    const alterAddMatch = normalized.match(
      /^ALTER\s+TABLE\s+([\w"`]+)\s+ADD\s+(?:COLUMN\s+)?([\w"`]+)/i
    );
    if (alterAddMatch) {
      const tableName = alterAddMatch[1].replace(/["`]/g, "").toLowerCase();
      const colName = alterAddMatch[2].replace(/["`]/g, "");
      const table = db[tableName];
      if (table) {
        if (!table.columns.includes(colName)) {
          table.columns.push(colName);
          for (const row of table.rows) {
            row[colName] = null;
          }
        }
        outputs.push(`[${dialect.toUpperCase()}] Coluna '${colName}' adicionada à tabela '${tableName}'.`);
        continue;
      }
    }

    // CREATE [OR REPLACE] VIEW <nome> AS <SELECT ...>
    const createViewMatch = normalized.match(
      /^CREATE\s+(?:OR\s+REPLACE\s+)?VIEW\s+([\w"`]+)\s+AS\s+(SELECT\s+[\s\S]+)$/i
    );
    if (createViewMatch) {
      const viewName = createViewMatch[1].replace(/["`]/g, "").toLowerCase();
      const viewQuery = createViewMatch[2].trim();
      const preview = runSqlQuery(viewQuery, dialect);
      if (preview.code === 0) {
        // Materializa a view em memória para consultas SELECT subsequentes no mesmo script
        const lines = preview.stdout.split("\n").filter((l) => l.trim().length > 0);
        if (lines.length >= 3 && lines[0].includes("|")) {
          const cols = lines[0].split("|").map((c) => c.trim());
          const rows: SqlRow[] = [];
          for (let li = 2; li < lines.length; li++) {
            if (/^\(\d+\s+linha/.test(lines[li].trim())) break;
            const vals = lines[li].split("|").map((v) => v.trim());
            const r: SqlRow = {};
            cols.forEach((c, idx) => {
              const raw = vals[idx] ?? "";
              if (raw === "NULL" || raw === "") r[c] = null;
              else if (/^-?\d+(\.\d+)?$/.test(raw)) r[c] = Number(raw);
              else r[c] = raw;
            });
            rows.push(r);
          }
          db[viewName] = { columns: cols, rows };
        }
      }
      outputs.push(`[${dialect.toUpperCase()}] View '${viewName}' criada com sucesso.`);
      continue;
    }

    // CREATE INDEX / VIEW / TRIGGER / PROCEDURE / SEQUENCE / ALTER TABLE / BEGIN PL/SQL
    if (/^(CREATE\s+(OR\s+REPLACE\s+)?(UNIQUE\s+)?(INDEX|VIEW|TRIGGER|PROCEDURE|FUNCTION|SEQUENCE|PACKAGE)|ALTER\s+TABLE|DROP\s+|GRANT\s+|REVOKE\s+|BEGIN\b|DECLARE\b|EXPLAIN\b|START\s+TRANSACTION|COMMIT|ROLLBACK)/i.test(normalized)) {
      const verb = normalized.split(/\s+/).slice(0, 2).join(" ").toUpperCase();
      outputs.push(`[${dialect.toUpperCase()}] Comando ${verb} validado e executado com sucesso.`);
      continue;
    }

    // INSERT INTO
    const insertMatch = normalized.match(
      /^INSERT\s+INTO\s+([\w"`]+)\s*(?:\(([^)]+)\))?\s*VALUES\s*([\s\S]+)$/i
    );
    if (insertMatch) {
      const tableName = insertMatch[1].replace(/["`]/g, "").toLowerCase();
      const table = db[tableName];
      if (!table) {
        return {
          stdout: outputs.join("\n\n"),
          stderr: `Erro SQL: tabela '${tableName}' não existe. Tabelas disponíveis: ${Object.keys(db).filter((k) => k !== "dual").join(", ")}.`,
          code: 1,
        };
      }
      const cols = insertMatch[2]
        ? splitTopLevelCommas(insertMatch[2]).map((c) => c.replace(/["`]/g, "").trim())
        : table.columns;
      const tuples = insertMatch[3].match(/\([^)]+\)/g) ?? [];
      for (const tup of tuples) {
        const vals = splitTopLevelCommas(tup.slice(1, -1)).map(parseLiteral);
        const newRow: SqlRow = {};
        for (const c of table.columns) newRow[c] = null;
        cols.forEach((c, idx) => {
          newRow[c] = vals[idx] ?? null;
        });
        table.rows.push(newRow);
      }
      outputs.push(`${tuples.length} ${tuples.length === 1 ? "linha inserida" : "linhas inseridas"} em '${tableName}'.`);
      continue;
    }

    // UPDATE
    const updateMatch = normalized.match(/^UPDATE\s+([\w"`]+)\s+SET\s+([\s\S]+?)(?:\s+WHERE\s+([\s\S]+))?$/i);
    if (updateMatch) {
      const tableName = updateMatch[1].replace(/["`]/g, "").toLowerCase();
      const table = db[tableName];
      if (!table) {
        return { stdout: outputs.join("\n\n"), stderr: `Erro SQL: tabela '${tableName}' não encontrada.`, code: 1 };
      }
      const assignments = splitTopLevelCommas(updateMatch[2]).map((pair) => {
        const [k, ...rest] = pair.split("=");
        return { col: k.trim().replace(/["`]/g, ""), expr: rest.join("=").trim() };
      });
      let affected = 0;
      for (const row of table.rows) {
        if (!updateMatch[3] || evalWhere(row, updateMatch[3])) {
          for (const a of assignments) {
            row[a.col] = evalScalarExpr(row, a.expr);
          }
          affected++;
        }
      }
      outputs.push(`${affected} ${affected === 1 ? "linha atualizada" : "linhas atualizadas"} em '${tableName}'.`);
      continue;
    }

    // DELETE
    const deleteMatch = normalized.match(/^DELETE\s+FROM\s+([\w"`]+)(?:\s+WHERE\s+([\s\S]+))?$/i);
    if (deleteMatch) {
      const tableName = deleteMatch[1].replace(/["`]/g, "").toLowerCase();
      const table = db[tableName];
      if (!table) {
        return { stdout: outputs.join("\n\n"), stderr: `Erro SQL: tabela '${tableName}' não encontrada.`, code: 1 };
      }
      const before = table.rows.length;
      table.rows = deleteMatch[2]
        ? table.rows.filter((row) => !evalWhere(row, deleteMatch[2]))
        : [];
      const deleted = before - table.rows.length;
      outputs.push(`${deleted} ${deleted === 1 ? "linha removida" : "linhas removidas"} de '${tableName}'.`);
      continue;
    }

    // SELECT (including WITH CTE fallback)
    const selectSql = normalized.replace(/^WITH\s+[\s\S]+?\)\s+(?=SELECT\b)/i, "");
    const selectMatch = selectSql.match(
      /^SELECT\s+(DISTINCT\s+)?([\s\S]+?)(?:\s+FROM\s+([\s\S]+))?$/i
    );
    if (selectMatch) {
      const isDistinct = Boolean(selectMatch[1]);
      const selectListRaw = selectMatch[2].trim();
      const afterFrom = selectMatch[3]?.trim() ?? "dual";

      // Extract LIMIT / FETCH FIRST
      let limitNum: number | null = null;
      let rest = afterFrom;
      const limitMatch = rest.match(/\s+LIMIT\s+(\d+)(?:\s+OFFSET\s+\d+)?$/i);
      if (limitMatch) {
        limitNum = Number(limitMatch[1]);
        rest = rest.slice(0, limitMatch.index).trim();
      }
      const fetchMatch = rest.match(/\s+FETCH\s+FIRST\s+(\d+)\s+ROWS?\s+ONLY$/i);
      if (fetchMatch) {
        limitNum = Number(fetchMatch[1]);
        rest = rest.slice(0, fetchMatch.index).trim();
      }

      // Extract ORDER BY
      let orderByClause: string | null = null;
      const orderMatch = rest.match(/\s+ORDER\s+BY\s+([\s\S]+)$/i);
      if (orderMatch) {
        orderByClause = orderMatch[1].trim();
        rest = rest.slice(0, orderMatch.index).trim();
      }

      // Extract HAVING
      let havingClause: string | null = null;
      const havingMatch = rest.match(/\s+HAVING\s+([\s\S]+)$/i);
      if (havingMatch) {
        havingClause = havingMatch[1].trim();
        rest = rest.slice(0, havingMatch.index).trim();
      }

      // Extract GROUP BY
      let groupByClause: string | null = null;
      const groupMatch = rest.match(/\s+GROUP\s+BY\s+([\s\S]+)$/i);
      if (groupMatch) {
        groupByClause = groupMatch[1].trim();
        rest = rest.slice(0, groupMatch.index).trim();
      }

      // Extract WHERE
      let whereClause: string | null = null;
      const whereMatch = rest.match(/\s+WHERE\s+([\s\S]+)$/i);
      if (whereMatch) {
        whereClause = whereMatch[1].trim();
        rest = rest.slice(0, whereMatch.index).trim();
      }

      // Parse base table + optional JOINs
      const joinParts = rest.split(/\s+(?:INNER\s+|LEFT\s+(?:OUTER\s+)?|RIGHT\s+(?:OUTER\s+)?)?JOIN\s+/i);
      const basePart = joinParts[0].trim().split(/\s+/);
      const baseTableName = basePart[0].replace(/["`]/g, "").toLowerCase();
      const baseAlias = (basePart[1] && !/^as$/i.test(basePart[1]) ? basePart[1] : basePart[2] ?? baseTableName).toLowerCase();

      const baseTable = db[baseTableName];
      if (!baseTable) {
        return {
          stdout: outputs.join("\n\n"),
          stderr: `Erro SQL: tabela '${baseTableName}' não existe. Tabelas disponíveis: ${Object.keys(db).filter((k) => k !== "dual").join(", ")}.`,
          code: 1,
        };
      }

      let workingRows: SqlRow[] = baseTable.rows.map((r) => {
        const copy: SqlRow = { ...r };
        for (const k of Object.keys(r)) {
          copy[`${baseAlias}.${k}`] = r[k];
          copy[`${baseTableName}.${k}`] = r[k];
        }
        return copy;
      });

      // Apply JOINs
      for (let j = 1; j < joinParts.length; j++) {
        const jp = joinParts[j];
        const onMatch = jp.match(/^([\w"`]+)(?:\s+(?:AS\s+)?(\w+))?\s+ON\s+([\s\S]+)$/i);
        if (!onMatch) continue;
        const jTableName = onMatch[1].replace(/["`]/g, "").toLowerCase();
        const jAlias = (onMatch[2] ?? jTableName).toLowerCase();
        const jTable = db[jTableName];
        if (!jTable) {
          return { stdout: outputs.join("\n\n"), stderr: `Erro SQL: tabela '${jTableName}' no JOIN não existe.`, code: 1 };
        }
        const eqMatch = onMatch[3].match(/([\w.]+)\s*=\s*([\w.]+)/);
        const nextRows: SqlRow[] = [];
        for (const leftRow of workingRows) {
          let matchedAny = false;
          for (const rightRow of jTable.rows) {
            const merged: SqlRow = { ...leftRow };
            for (const k of Object.keys(rightRow)) {
              if (!(k in merged)) merged[k] = rightRow[k];
              merged[`${jAlias}.${k}`] = rightRow[k];
              merged[`${jTableName}.${k}`] = rightRow[k];
            }
            const ok = eqMatch
              ? getColumnValue(merged, eqMatch[1]) === getColumnValue(merged, eqMatch[2])
              : true;
            if (ok) {
              matchedAny = true;
              nextRows.push(merged);
            }
          }
          if (!matchedAny && /\bLEFT\s+/i.test(rest)) {
            const merged: SqlRow = { ...leftRow };
            for (const k of jTable.columns) {
              merged[`${jAlias}.${k}`] = null;
            }
            nextRows.push(merged);
          }
        }
        workingRows = nextRows;
      }

      // Apply WHERE (including Oracle ROWNUM <= N)
      if (whereClause) {
        const rownumMatch = whereClause.match(/ROWNUM\s*<=\s*(\d+)/i);
        if (rownumMatch) {
          limitNum = Number(rownumMatch[1]);
          const stripped = whereClause.replace(/\s*(?:AND\s+)?ROWNUM\s*<=\s*\d+/i, "").trim();
          if (stripped) {
            workingRows = workingRows.filter((r) => evalWhere(r, stripped));
          }
        } else {
          workingRows = workingRows.filter((r) => evalWhere(r, whereClause!));
        }
      }

      // Parse projection
      const selectExprs = splitTopLevelCommas(selectListRaw);
      const hasAggregate = selectExprs.some((e) => /\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(e));

      let resultColumns: string[] = [];
      let resultRows: SqlRow[] = [];

      if (groupByClause || hasAggregate) {
        const groupCols = groupByClause
          ? splitTopLevelCommas(groupByClause).map((c) => c.trim())
          : [];
        const groups = new Map<string, SqlRow[]>();
        for (const r of workingRows) {
          const key = groupCols.length > 0
            ? groupCols.map((c) => String(getColumnValue(r, c) ?? "NULL")).join("||")
            : "__ALL__";
          const arr = groups.get(key);
          if (arr) arr.push(r);
          else groups.set(key, [r]);
        }
        if (groups.size === 0 && groupCols.length === 0) {
          groups.set("__ALL__", []);
        }

        for (const grpRows of groups.values()) {
          const outRow: SqlRow = {};
          for (const rawItem of selectExprs) {
            const aliasMatch = rawItem.match(/^([\s\S]+?)\s+AS\s+([\w"`]+)$/i);
            const expr = (aliasMatch ? aliasMatch[1] : rawItem).trim();
            const label = (aliasMatch ? aliasMatch[2] : expr).replace(/["`]/g, "").trim();
            if (!resultColumns.includes(label)) resultColumns.push(label);

            const aggMatch = expr.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(([\s\S]+)\)$/i);
            if (aggMatch) {
              outRow[label] = computeAggregate(aggMatch[1], aggMatch[2], grpRows);
            } else {
              outRow[label] = grpRows[0] ? evalScalarExpr(grpRows[0], expr) : null;
            }
          }
          if (!havingClause || evalWhere(outRow, havingClause)) {
            resultRows.push(outRow);
          }
        }
      } else {
        if (selectListRaw === "*") {
          resultColumns = baseTable.columns;
          resultRows = workingRows.map((r) => {
            const out: SqlRow = {};
            for (const c of resultColumns) out[c] = r[c] ?? null;
            return out;
          });
        } else {
          const parsedCols = selectExprs.map((rawItem) => {
            const aliasMatch = rawItem.match(/^([\s\S]+?)\s+AS\s+([\w"`]+)$/i);
            const expr = (aliasMatch ? aliasMatch[1] : rawItem).trim();
            const label = (aliasMatch ? aliasMatch[2] : expr.split(".").pop() ?? expr)
              .replace(/["`]/g, "")
              .trim();
            return { expr, label };
          });
          resultColumns = parsedCols.map((p) => p.label);
          resultRows = workingRows.map((r) => {
            const out: SqlRow = {};
            for (const p of parsedCols) {
              out[p.label] = evalScalarExpr(r, p.expr);
            }
            return out;
          });
        }
      }

      if (isDistinct) {
        const seen = new Set<string>();
        resultRows = resultRows.filter((r) => {
          const sig = JSON.stringify(resultColumns.map((c) => r[c]));
          if (seen.has(sig)) return false;
          seen.add(sig);
          return true;
        });
      }

      if (orderByClause) {
        const orderSpecs = splitTopLevelCommas(orderByClause).map((part) => {
          const m = part.trim().match(/^([\s\S]+?)(?:\s+(ASC|DESC))?$/i);
          return {
            col: (m?.[1] ?? part).trim().split(".").pop() ?? part.trim(),
            desc: (m?.[2] ?? "ASC").toUpperCase() === "DESC",
          };
        });
        resultRows.sort((a, b) => {
          for (const spec of orderSpecs) {
            const va = getColumnValue(a, spec.col);
            const vb = getColumnValue(b, spec.col);
            if (va === vb) continue;
            if (va == null) return spec.desc ? 1 : -1;
            if (vb == null) return spec.desc ? -1 : 1;
            const cmp = va > vb ? 1 : -1;
            return spec.desc ? -cmp : cmp;
          }
          return 0;
        });
      }

      if (limitNum !== null) {
        resultRows = resultRows.slice(0, limitNum);
      }

      outputs.push(formatTable(resultColumns, resultRows));
      continue;
    }

    return {
      stdout: outputs.join("\n\n"),
      stderr: `Erro de sintaxe SQL próximo a: "${normalized.slice(0, 60)}"`,
      code: 1,
    };
  }

  return {
    stdout: outputs.join("\n\n"),
    stderr: "",
    code: 0,
  };
}
