export type TicketType =
  | "Bugfix"
  | "Feature"
  | "Refactoring"
  | "Performance"
  | "Security"
  | "Testing";

export type TicketPriority = "P0 Crítico" | "P1 Alta" | "P2 Média";

export interface ProLabTicket {
  id: string;
  code: string;
  title: string;
  type: TicketType;
  priority: TicketPriority;
  estimatedMin: number;
  fileName: string;
  language: "java" | "javascript";
  difficulty: "Básica" | "Intermediária" | "Avançada";
  xp: number;
  context: string;
  acceptanceCriteria: string[];
  testCases: string[];
  starterCode: string;
  /** Código de teste anexado automaticamente para validar os critérios de aceite */
  testHarness: string;
  expectedMarker: string;
  hint: string;
}

export const PRO_LAB_STORAGE_KEY = "formacao_pro_lab_solved_v1";
export const PRO_LAB_DRAFTS_STORAGE_KEY = "formacao_pro_lab_drafts_v1";

export const PRO_LAB_TICKETS: ProLabTicket[] = [
  {
    id: "ticket-0042",
    code: "#0042",
    title: "Corrigir venda com estoque insuficiente",
    type: "Bugfix",
    priority: "P0 Crítico",
    estimatedMin: 10,
    fileName: "EstoqueService.java",
    language: "java",
    difficulty: "Intermediária",
    xp: 250,
    context:
      "O sistema comercial permite vendas de produtos sem saldo suficiente, deixando o estoque negativo quando dois pedidos chegam ao mesmo tempo.",
    acceptanceCriteria: [
      "Verificar saldo disponível antes de confirmar a venda.",
      "Impedir estoque negativo (inclusive em vendas concorrentes usando synchronized).",
      "Lançar IllegalStateException com mensagem clara quando saldo for insuficiente.",
      "Rejeitar quantidades <= 0 com IllegalArgumentException.",
    ],
    testCases: [
      "realizarVenda(3) com saldo 5 → reduz saldo para 2",
      "realizarVenda(4) com saldo 2 → lança IllegalStateException e mantém saldo 2",
      "realizarVenda(0) → lança IllegalArgumentException",
    ],
    starterCode: `class EstoqueService {
    private int saldo;

    public EstoqueService(int saldoInicial) {
        this.saldo = saldoInicial;
    }

    public int getSaldo() {
        return saldo;
    }

    // BUG: permite vender quantidade inválida ou maior que o saldo disponível!
    public synchronized void realizarVenda(int quantidade) {
        // TODO: valide quantidade <= 0 (IllegalArgumentException)
        // TODO: valide quantidade > saldo (IllegalStateException)
        this.saldo -= quantidade;
    }
}`,
    testHarness: `
public class Main {
    public static void main(String[] args) {
        EstoqueService svc = new EstoqueService(5);
        svc.realizarVenda(3);
        if (svc.getSaldo() != 2) throw new AssertionError("Esperado saldo 2, obtido: " + svc.getSaldo());

        boolean bloqueouSemSaldo = false;
        try {
            svc.realizarVenda(4);
        } catch (IllegalStateException e) {
            bloqueouSemSaldo = true;
        }
        if (!bloqueouSemSaldo) throw new AssertionError("Permitiu estoque negativo!");
        if (svc.getSaldo() != 2) throw new AssertionError("Operação não foi atômica!");

        boolean bloqueouZero = false;
        try {
            svc.realizarVenda(0);
        } catch (IllegalArgumentException e) {
            bloqueouZero = true;
        }
        if (!bloqueouZero) throw new AssertionError("Permitiu quantidade <= 0!");

        System.out.println("LAB_TESTS_PASSED");
    }
}`,
    expectedMarker: "LAB_TESTS_PASSED",
    hint: "Adicione: if (quantidade <= 0) throw new IllegalArgumentException(\"Quantidade inválida\"); e if (quantidade > saldo) throw new IllegalStateException(\"Estoque insuficiente\"); antes de subtrair.",
  },
  {
    id: "ticket-0043",
    code: "#0043",
    title: "Corrigir desconto incorreto no valor limite (R$ 100)",
    type: "Bugfix",
    priority: "P1 Alta",
    estimatedMin: 5,
    fileName: "checkoutDesconto.js",
    language: "javascript",
    difficulty: "Básica",
    xp: 120,
    context:
      "Clientes que compram exatamente R$ 100,00 reclamam que o desconto de 10% não está sendo aplicado no checkout.",
    acceptanceCriteria: [
      "Conceder 10% de desconto em compras a partir de R$ 100,00 (valor >= 100).",
      "Não aplicar desconto para compras abaixo de R$ 100,00.",
      "Arredondar para 2 casas decimais.",
    ],
    testCases: [
      "calcularTotalComDesconto(80) → retorna 80 (sem desconto)",
      "calcularTotalComDesconto(100) → retorna 90 (10% aplicado no limite)",
      "calcularTotalComDesconto(150) → retorna 135",
    ],
    starterCode: `function calcularTotalComDesconto(valor) {
  // BUG: usa > em vez de >=
  if (valor > 100) {
    return Number((valor * 0.9).toFixed(2));
  }
  return Number(valor.toFixed(2));
}`,
    testHarness: `
if (calcularTotalComDesconto(80) !== 80) throw new Error("Falhou para R$ 80");
if (calcularTotalComDesconto(100) !== 90) throw new Error("Falhou no limite R$ 100 (esperado 90)");
if (calcularTotalComDesconto(150) !== 135) throw new Error("Falhou para R$ 150");
console.log("LAB_TESTS_PASSED");
`,
    expectedMarker: "LAB_TESTS_PASSED",
    hint: "Troque a condição `valor > 100` por `valor >= 100`.",
  },
  {
    id: "ticket-0044",
    code: "#0044",
    title: "Corrigir autorização insuficiente (IDOR / RBAC)",
    type: "Security",
    priority: "P0 Crítico",
    estimatedMin: 8,
    fileName: "pedidoAuth.js",
    language: "javascript",
    difficulty: "Intermediária",
    xp: 220,
    context:
      "Auditoria de segurança detectou que qualquer usuário autenticado consegue visualizar pedidos de outros clientes trocando o ID na URL.",
    acceptanceCriteria: [
      "Permitir acesso se o usuário for o dono do pedido (pedido.usuarioId === usuario.id).",
      "Permitir acesso se o usuário tiver role === 'ADMIN'.",
      "Negar acesso (retornar false) para todos os demais casos.",
    ],
    testCases: [
      "Dono do pedido (u1) → retorna true",
      "Usuário com role ADMIN → retorna true",
      "Outro usuário comum (u2) → retorna false",
      "Usuário nulo / anônimo → retorna false",
    ],
    starterCode: `function podeVisualizarPedido(usuario, pedido) {
  // FALHA DE SEGURANÇA: libera qualquer usuário logado!
  return Boolean(usuario && usuario.id);
}`,
    testHarness: `
const pedido = { id: 99, usuarioId: "u1" };
if (podeVisualizarPedido({ id: "u1", role: "USER" }, pedido) !== true) throw new Error("Dono deve poder ver");
if (podeVisualizarPedido({ id: "u2", role: "ADMIN" }, pedido) !== true) throw new Error("ADMIN deve poder ver");
if (podeVisualizarPedido({ id: "u2", role: "USER" }, pedido) !== false) throw new Error("Outro usuário NÃO pode ver!");
if (podeVisualizarPedido(null, pedido) !== false) throw new Error("Anônimo NÃO pode ver!");
console.log("LAB_TESTS_PASSED");
`,
    expectedMarker: "LAB_TESTS_PASSED",
    hint: "Retorne `Boolean(usuario && pedido && (usuario.role === 'ADMIN' || usuario.id === pedido.usuarioId))`.",
  },
  {
    id: "ticket-0045",
    code: "#0045",
    title: "Otimizar busca de duplicados de O(n²) para O(n)",
    type: "Performance",
    priority: "P1 Alta",
    estimatedMin: 10,
    fileName: "conciliacaoPedidos.js",
    language: "javascript",
    difficulty: "Intermediária",
    xp: 200,
    context:
      "A rotina de conciliação de pedidos está levando 12 segundos para 50.000 itens por usar loops aninhados. Reescreva usando Set em tempo linear O(n).",
    acceptanceCriteria: [
      "Retornar array com os IDs duplicados (sem repetir o mesmo ID na saída).",
      "Executar em menos de 100ms para 20.000 itens usando Set.",
    ],
    testCases: [
      "encontrarDuplicados([1, 2, 3, 2, 4, 1, 2]) → retorna [1, 2]",
      "Lote de 20.000 itens → retorna 10.000 duplicados em < 250ms",
    ],
    starterCode: `function encontrarDuplicados(ids) {
  const vistos = new Set();
  const duplicados = new Set();
  // TODO: percorra ids em O(n) preenchendo vistos e duplicados
  return Array.from(duplicados);
}`,
    testHarness: `
const res = encontrarDuplicados([1, 2, 3, 2, 4, 1, 2]);
if (JSON.stringify(res.sort((a,b)=>a-b)) !== "[1,2]") throw new Error("Esperado [1,2], obtido: " + JSON.stringify(res));
const grande = Array.from({ length: 20000 }, (_, i) => i % 10000);
const t0 = Date.now();
const resGrande = encontrarDuplicados(grande);
const elapsed = Date.now() - t0;
if (resGrande.length !== 10000) throw new Error("Falha no lote grande");
if (elapsed > 250) throw new Error("Muito lento: " + elapsed + "ms");
console.log("LAB_TESTS_PASSED");
`,
    expectedMarker: "LAB_TESTS_PASSED",
    hint: "No loop `for (const id of ids)`: se `vistos.has(id)`, adicione em `duplicados`; senão adicione em `vistos`.",
  },
  {
    id: "ticket-0046",
    code: "#0046",
    title: "Implementar Feature: Cadastro de Fornecedor com Validação de CNPJ",
    type: "Feature",
    priority: "P2 Média",
    estimatedMin: 8,
    fileName: "fornecedorService.js",
    language: "javascript",
    difficulty: "Básica",
    xp: 160,
    context:
      "O time de compras precisa cadastrar fornecedores normalizando o CNPJ (removendo pontuação) e garantindo que tenha exatamente 14 dígitos numéricos.",
    acceptanceCriteria: [
      "Remover caracteres não numéricos do CNPJ.",
      "Lançar erro se o CNPJ limpo não tiver 14 dígitos.",
      "Retornar objeto `{ nome, cnpjLimpo }` com nome sem espaços extras nas pontas.",
    ],
    testCases: [
      "cadastrarFornecedor('  Tech Parts Ltda  ', '12.345.678/0001-99') → normaliza nome e CNPJ",
      "cadastrarFornecedor('X', '12345') → lança Error de CNPJ inválido",
    ],
    starterCode: `function cadastrarFornecedor(nome, cnpj) {
  // TODO: limpe o cnpj, valide 14 dígitos e retorne { nome: nome.trim(), cnpjLimpo }
  return { nome, cnpjLimpo: cnpj };
}`,
    testHarness: `
const ok = cadastrarFornecedor("  Tech Parts Ltda  ", "12.345.678/0001-99");
if (ok.nome !== "Tech Parts Ltda" || ok.cnpjLimpo !== "12345678000199") throw new Error("Normalização incorreta");
let falhou = false;
try { cadastrarFornecedor("X", "12345"); } catch { falhou = true; }
if (!falhou) throw new Error("Deveria rejeitar CNPJ com menos de 14 dígitos");
console.log("LAB_TESTS_PASSED");
`,
    expectedMarker: "LAB_TESTS_PASSED",
    hint: "Use `const cnpjLimpo = String(cnpj || '').replace(/\\D/g, '');` e valide `if (cnpjLimpo.length !== 14) throw new Error('CNPJ inválido');`.",
  },
];
