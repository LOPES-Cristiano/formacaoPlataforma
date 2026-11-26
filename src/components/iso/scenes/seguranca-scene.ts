import {
  BOUNCY,
  BZ,
  LIVE_FIT,
  makeScene,
  sinkTo,
  type CalloutDef,
  type Group,
  type PartDef,
  type TrackBenchSpec,
  type WireDef,
} from "./types";

const PARTS: PartDef[] = [
  // Passo 0 · Tríade CIA, Allowlist & 401 vs 403
  {
    id: "bad-payload",
    kind: "slab",
    tone: "danger",
    r: 3,
    bevel: 0.7,
    hatch: true,
    label: "PAYLOAD",
    labelSize: 6.4,
    ariaLabel: "Entrada maliciosa externa barrada na borda",
    enter: (p) => ({ x: p.x - 16 }),
  },
  {
    id: "allow-gate",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 1,
    label: "ALLOW",
    labelSize: 7.4,
    dots: { cols: 2, rows: 3, gap: 12, glow: true },
    ariaLabel: "Portão Allowlist validando formato estrito",
    enter: () => ({ h: 0 }),
  },
  {
    id: "gate-401",
    kind: "slab",
    tone: "warn",
    r: 3.5,
    bevel: 0.8,
    label: "401 ID?",
    labelSize: 6.8,
    ariaLabel: "Autenticação HTTP 401 (quem é você?)",
    enter: sinkTo(BZ),
  },
  {
    id: "gate-403",
    kind: "slab",
    tone: "ink",
    r: 3.5,
    bevel: 0.8,
    label: "403 ROLE",
    labelSize: 6.4,
    ariaLabel: "Autorização HTTP 403 (sem permissão)",
    enter: sinkTo(BZ),
  },
  {
    id: "cia-core",
    kind: "cyl",
    tone: "ok",
    steps: 32,
    bevel: 0.7,
    knurl: 24,
    glow: true,
    spring: BOUNCY,
    label: "CIA",
    labelSize: 8.5,
    ariaLabel: "Ativo protegido pela tríade Confidencialidade, Integridade e Disponibilidade",
    enter: (p) => ({ z: p.z + 36 }),
  },

  // Passo 1 · AppSec, Secrets Scanner & LGPD Masking
  {
    id: "secret-leak",
    kind: "slab",
    tone: "danger",
    r: 3,
    bevel: 0.7,
    hatch: true,
    label: "API_KEY",
    labelSize: 6.5,
    ariaLabel: "Chave secreta acidentalmente incluída em commit",
    enter: sinkTo(BZ),
  },
  {
    id: "git-scanner",
    kind: "slab",
    tone: "warn",
    r: 4,
    bevel: 0.9,
    label: "SCANNER",
    labelSize: 6.8,
    ariaLabel: "Scanner de segredos bloqueando vazamento no repositório",
    enter: () => ({ h: 0 }),
  },
  {
    id: "pii-scrubber",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 0.9,
    hatch: true,
    label: "MASK CPF",
    labelSize: 6.6,
    ariaLabel: "Filtro LGPD mascarando CPF e dados pessoais",
    enter: sinkTo(BZ),
  },
  {
    id: "clean-log",
    kind: "cyl",
    tone: "ok",
    steps: 30,
    bevel: 0.6,
    knurl: 20,
    glow: true,
    label: "LOG ***",
    labelSize: 6.8,
    ariaLabel: "Log de auditoria anonimizado sem PII",
    enter: (p) => ({ z: p.z + 34 }),
  },

  // Passo 2 · OWASP, Salt + scrypt, HMAC & Anti-SSRF
  {
    id: "salt-cyl",
    kind: "cyl",
    tone: "brand",
    steps: 28,
    bevel: 0.6,
    knurl: 20,
    label: "SALT",
    labelSize: 7.2,
    ariaLabel: "Salt aleatório único por senha",
    enter: (p) => ({ z: p.z + 32 }),
  },
  {
    id: "scrypt-vault",
    kind: "slab",
    tone: "ink",
    r: 4.5,
    bevel: 1,
    hatch: true,
    label: "SCRYPT",
    labelSize: 7.4,
    ariaLabel: "Cofre de senhas com hash adaptativo scrypt",
    enter: () => ({ h: 0 }),
  },
  {
    id: "hmac-seal",
    kind: "cyl",
    tone: "ok",
    steps: 30,
    bevel: 0.6,
    knurl: 22,
    glow: true,
    spring: BOUNCY,
    label: "HMAC",
    labelSize: 7.2,
    ariaLabel: "Verificador de assinatura criptográfica HMAC/JWT",
    enter: (p) => ({ z: p.z + 36 }),
  },
  {
    id: "ssrf-shield",
    kind: "slab",
    tone: "warn",
    r: 3.5,
    bevel: 0.8,
    label: "NO SSRF",
    labelSize: 7.2,
    ariaLabel: "Barreira contra Path Traversal ../ e SSRF para rede interna",
    enter: sinkTo(BZ),
  },

  // Passo 3 · Anti-IDOR, Rate Limiter & Container Non-Root
  {
    id: "rate-limiter",
    kind: "slab",
    tone: "warn",
    r: 3.5,
    bevel: 0.8,
    label: "429 LIM",
    labelSize: 6.8,
    dots: { cols: 3, rows: 1, gap: 11, glow: true },
    ariaLabel: "Rate Limiter barrando força bruta com HTTP 429",
    enter: sinkTo(BZ),
  },
  {
    id: "idor-guard",
    kind: "slab",
    tone: "brand",
    r: 4.5,
    bevel: 1,
    hatch: true,
    label: "OWNER==",
    labelSize: 7,
    ariaLabel: "Verificador anti-IDOR exigindo ownerId == user.id",
    enter: () => ({ h: 0 }),
  },
  {
    id: "nonroot-ctr",
    kind: "slab",
    tone: "ok",
    r: 4.5,
    bevel: 1,
    glow: true,
    label: "UID 1001",
    labelSize: 7.2,
    ariaLabel: "Container endurecido rodando sem privilégio root",
    enter: sinkTo(BZ),
  },

  // Passo 4 · Defesa em Profundidade: CSP -> RBAC -> Prepared SQL -> IR Playbook
  {
    id: "layer-csp",
    kind: "slab",
    tone: "brand",
    r: 3.5,
    bevel: 0.8,
    label: "CSP",
    labelSize: 7.5,
    ariaLabel: "Camada Content-Security-Policy no navegador",
    enter: () => ({ h: 0 }),
  },
  {
    id: "layer-rbac",
    kind: "slab",
    tone: "ink",
    r: 3.5,
    bevel: 0.9,
    hatch: true,
    label: "RBAC",
    labelSize: 7.4,
    ariaLabel: "Matriz de controle de acesso RBAC na API",
    enter: () => ({ h: 0 }),
  },
  {
    id: "layer-sql",
    kind: "slab",
    tone: "ok",
    r: 3.5,
    bevel: 0.9,
    label: "PREP SQL",
    labelSize: 6.6,
    ariaLabel: "Consultas parametrizadas Prepared Statement no banco",
    enter: () => ({ h: 0 }),
  },
  {
    id: "ir-playbook",
    kind: "cyl",
    tone: "ok",
    steps: 32,
    bevel: 0.7,
    knurl: 22,
    glow: true,
    spring: BOUNCY,
    label: "IR SIEM",
    labelSize: 6.8,
    ariaLabel: "Playbook de resposta e contenção de incidentes",
    enter: (p) => ({ z: p.z + 38 }),
  },
];

const POSES: Group[] = [
  // 0 · Mentalidade CIA, Allowlist & 401 vs 403
  {
    "bad-payload": { x: 18, y: 80, w: 42, d: 40, z: BZ, h: 20, delay: 0 },
    "allow-gate": { x: 78, y: 68, w: 54, d: 64, z: BZ, h: 42, delay: 80 },
    "gate-401": { x: 152, y: 44, w: 54, d: 48, z: BZ, h: 28, delay: 160 },
    "gate-403": { x: 152, y: 112, w: 54, d: 48, z: BZ, h: 32, delay: 210 },
    "cia-core": { x: 226, y: 74, w: 52, d: 52, z: BZ, h: 38, g: 1, delay: 290 },
  },

  // 1 · Fundamentos AppSec: Secrets & LGPD
  {
    "secret-leak": { x: 20, y: 54, w: 48, d: 42, z: BZ, h: 20, delay: 0 },
    "git-scanner": { x: 86, y: 48, w: 58, d: 54, z: BZ, h: 38, delay: 80 },
    "pii-scrubber": { x: 158, y: 92, w: 58, d: 54, z: BZ, h: 34, delay: 170 },
    "clean-log": { x: 232, y: 94, w: 48, d: 48, z: BZ, h: 28, g: 1, delay: 260 },
  },

  // 2 · Defesa OWASP: Salt + scrypt, HMAC & Anti-SSRF
  {
    "salt-cyl": { x: 24, y: 78, w: 44, d: 44, z: BZ, h: 24, delay: 0 },
    "scrypt-vault": { x: 86, y: 68, w: 64, d: 62, z: BZ, h: 44, delay: 90 },
    "hmac-seal": { x: 174, y: 46, w: 48, d: 48, z: BZ, h: 28, g: 1, delay: 190 },
    "ssrf-shield": { x: 170, y: 116, w: 94, d: 46, z: BZ, h: 30, delay: 250 },
  },

  // 3 · Cripto & Hardening: Rate Limiter, Anti-IDOR & Non-Root
  {
    "rate-limiter": { x: 20, y: 78, w: 54, d: 52, z: BZ, h: 32, delay: 0 },
    "idor-guard": { x: 94, y: 72, w: 66, d: 64, z: BZ, h: 42, delay: 90 },
    "nonroot-ctr": { x: 184, y: 74, w: 86, d: 60, z: BZ, h: 36, g: 1, delay: 190 },
  },

  // 4 · Defesa Avançada Zero Trust: CSP -> RBAC -> SQL -> IR
  {
    "layer-csp": { x: 18, y: 76, w: 46, d: 58, z: BZ, h: 28, delay: 0 },
    "layer-rbac": { x: 80, y: 72, w: 50, d: 66, z: BZ, h: 36, delay: 80 },
    "layer-sql": { x: 146, y: 76, w: 54, d: 58, z: BZ, h: 42, delay: 160 },
    "ir-playbook": { x: 218, y: 78, w: 58, d: 54, z: BZ, h: 32, g: 1, delay: 250 },
  },
];

const WIRES: WireDef[] = [
  // Passo 0
  {
    id: "w-sec0-in",
    points: [
      [60, 100, BZ + 0.6],
      [78, 100, BZ + 0.6],
    ],
    steps: [0],
    tone: "danger",
  },
  {
    id: "w-sec0-401",
    points: [
      [132, 86, BZ + 0.6],
      [152, 68, BZ + 0.6],
    ],
    steps: [0],
    tone: "warn",
  },
  {
    id: "w-sec0-403",
    points: [
      [132, 114, BZ + 0.6],
      [152, 136, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },
  {
    id: "w-sec0-cia",
    points: [
      [206, 68, BZ + 0.6],
      [216, 100, BZ + 0.6],
      [226, 100, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },

  // Passo 1
  {
    id: "w-sec1-leak",
    points: [
      [68, 75, BZ + 0.6],
      [86, 75, BZ + 0.6],
    ],
    steps: [1],
    tone: "danger",
  },
  {
    id: "w-sec1-mask",
    points: [
      [144, 86, BZ + 0.6],
      [158, 118, BZ + 0.6],
    ],
    steps: [1],
    tone: "brand",
  },
  {
    id: "w-sec1-log",
    points: [
      [216, 118, BZ + 0.6],
      [232, 118, BZ + 0.6],
    ],
    steps: [1],
    tone: "ok",
  },

  // Passo 2
  {
    id: "w-sec2-salt",
    points: [
      [68, 100, BZ + 0.6],
      [86, 100, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "w-sec2-hmac",
    points: [
      [150, 84, BZ + 0.6],
      [174, 70, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },
  {
    id: "w-sec2-ssrf",
    points: [
      [150, 114, BZ + 0.6],
      [170, 138, BZ + 0.6],
    ],
    steps: [2],
    tone: "warn",
  },

  // Passo 3
  {
    id: "w-sec3-rate",
    points: [
      [74, 104, BZ + 0.6],
      [94, 104, BZ + 0.6],
    ],
    steps: [3],
    tone: "warn",
  },
  {
    id: "w-sec3-idor",
    points: [
      [160, 104, BZ + 0.6],
      [184, 104, BZ + 0.6],
    ],
    steps: [3],
    tone: "ok",
  },

  // Passo 4
  {
    id: "w-sec4-1",
    points: [
      [64, 105, BZ + 0.6],
      [80, 105, BZ + 0.6],
    ],
    steps: [4],
    tone: "brand",
  },
  {
    id: "w-sec4-2",
    points: [
      [130, 105, BZ + 0.6],
      [146, 105, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
  {
    id: "w-sec4-3",
    points: [
      [200, 105, BZ + 0.6],
      [218, 105, BZ + 0.6],
    ],
    steps: [4],
    tone: "ok",
  },
];

const CALLOUTS: CalloutDef[] = [
  // Passo 0
  { id: "sg0-alw", part: "allow-gate", text: "Allowlist barra payload", tone: "brand", steps: [0], stem: 26 },
  { id: "sg0-401", part: "gate-401", text: "401 AuthN ≠ 403 AuthZ", tone: "warn", steps: [0], stem: 22 },
  { id: "sg0-cia", part: "cia-core", text: "Tríade CIA protegida", tone: "ok", steps: [0], stem: 22 },

  // Passo 1
  { id: "sg1-scn", part: "git-scanner", text: "bloqueia secret no Git", tone: "danger", steps: [1], stem: 24 },
  { id: "sg1-pii", part: "pii-scrubber", text: "mascara CPF · LGPD", tone: "brand", steps: [1], stem: 24 },
  { id: "sg1-log", part: "clean-log", text: "log sem PII sensível", tone: "ok", steps: [1], stem: 20 },

  // Passo 2
  { id: "sg2-scr", part: "scrypt-vault", text: "Salt + scrypt lento", tone: "brand", steps: [2], stem: 24 },
  { id: "sg2-hmc", part: "hmac-seal", text: "assinatura HMAC íntegra", tone: "ok", steps: [2], stem: 22 },
  { id: "sg2-srf", part: "ssrf-shield", text: "barra ../ e IP interno", tone: "warn", steps: [2], stem: 20 },

  // Passo 3
  { id: "sg3-lim", part: "rate-limiter", text: "Rate Limit · HTTP 429", tone: "warn", steps: [3], stem: 22 },
  { id: "sg3-idr", part: "idor-guard", text: "ownerId == user.id", tone: "brand", steps: [3], stem: 26 },
  { id: "sg3-uid", part: "nonroot-ctr", text: "container sem root", tone: "ok", steps: [3], stem: 22 },

  // Passo 4
  { id: "sg4-csp", part: "layer-csp", text: "CSP bloqueia XSS", tone: "brand", steps: [4], stem: 22 },
  { id: "sg4-sql", part: "layer-sql", text: "RBAC + Prepared SQL", tone: "ink", steps: [4], stem: 26 },
  { id: "sg4-ir", part: "ir-playbook", text: "contenção de incidente", tone: "ok", steps: [4], stem: 22 },
];

export const SEGURANCA_BENCH: TrackBenchSpec = {
  slug: "seguranca",
  benchTitle: "Bancada AppSec & Blue Team · Defesa em Profundidade",
  benchSubtitle:
    "Validação por allowlist, proteção de segredos e LGPD, criptografia scrypt/HMAC, anti-IDOR e camadas Zero Trust",
  scene: makeScene({
    parts: PARTS,
    poses: POSES,
    wires: WIRES,
    callouts: CALLOUTS,
    fit: LIVE_FIT,
    headroom: 52,
  }),
  steps: [
    {
      topicId: "mentalidade-cia-entradas",
      tag: "CIA & Allowlist",
      title: "Allowlist Estrita e Separação Clara entre 401 e 403",
      text: "Toda entrada externa é tratada como hostil até cruzar o portão ALLOWLIST de formato estrito, seguida pela distinção exata entre autenticação (401: quem é?) e autorização (403: pode fazer?).",
      note: "Blocklist tenta adivinhar ataques conhecidos e sempre perde para codificações novas; Allowlist define exatamente o único formato aceito na porta.",
      changes: [
        ["+", "Portão Allowlist rejeita caracteres e formatos fora do contrato"],
        ["+", "Portas 401 (identidade) e 403 (papel/escopo) desacopladas"],
        ["+", "Núcleo CIA preservado com confidencialidade e integridade"],
      ],
      code: `const CPF_ALLOW = /^\\d{11}$/;
if (!CPF_ALLOW.test(input)) throw new BadRequestError("formato inválido");`,
    },
    {
      topicId: "fundamentos-appsec",
      tag: "LGPD & Secrets",
      title: "Bloqueio de Segredos no Git e Mascaramento LGPD em Logs",
      text: "O scanner barra commits contendo chaves de API ou senhas hardcoded, enquanto o filtro de privacidade mascara CPF, e-mail e tokens antes de qualquer linha chegar ao armazenamento de logs.",
      note: "Uma chave vazada num commit antigo continua viva no histórico do Git mesmo apagando o arquivo depois — se vazou, revogue e rotacione imediatamente.",
      changes: [
        ["+", "Scanner pré-commit/CI impede push de API_KEY e tokens"],
        ["+", "Filtro LGPD redige CPF (***.456.789-**) em trânsito"],
        ["~", "Logs de observabilidade ficam úteis para debug sem vazar PII"],
      ],
      code: `const maskCpf = (v: string) => v.replace(/^(\\d{3})\\d{6}(\\d{2})$/, "$1.***.***-$2");
logger.info({ userId, cpf: maskCpf(cpf), event: "cadastro_ok" });`,
    },
    {
      topicId: "defesa-owasp",
      tag: "OWASP & Hash",
      title: "Salt + scrypt, Assinatura HMAC e Escudo Anti-SSRF / Traversal",
      text: "Senhas nunca são cifradas ou salvas em MD5/SHA puro: recebem SALT único + função lenta scrypt/Argon2. Tokens levam HMAC verificado e acessos a arquivos/URLs bloqueiam ../ e IPs internos.",
      note: "Em JWT, confiar no payload decodificado sem validar a assinatura HMAC (ou aceitar alg: none) entrega privilégio de admin para qualquer atacante.",
      changes: [
        ["+", "Cofre combina Salt aleatório + scrypt com comparação em tempo constante"],
        ["+", "Selo HMAC invalida qualquer adulteração de claims no token"],
        ["+", "Escudo de saída bloqueia Path Traversal (../) e SSRF (169.254.169.254)"],
      ],
      code: `const derived = scryptSync(senha, salt, 64);
const ok = timingSafeEqual(derived, hashSalvo);`,
    },
    {
      topicId: "cripto-hardening",
      tag: "Anti-IDOR & WAF",
      title: "Rate Limiting 429, Checagem Anti-IDOR e Container Não-Root",
      text: "O Rate Limiter freia ataques de força bruta na borda, o verificador OWNER== confere se o recurso pertence ao titular logado e o processo roda isolado como UID 1001 sem root.",
      note: "IDOR (Broken Object Level Authorization) é a falha nº 1 em APIs: trocar /faturas/104 por /faturas/105 jamais pode devolver a fatura do vizinho!",
      changes: [
        ["+", "Válvula 429 Too Many Requests contém credential stuffing"],
        ["+", "Guarda ownerId === req.user.id elimina acesso cruzado IDOR"],
        ["~", "Container endurecido com USER 1001 e filesystem read-only"],
      ],
      code: `const fatura = await repo.findById(req.params.id);
if (!fatura || fatura.ownerId !== req.user.id) return res.status(404).end();`,
    },
    {
      topicId: "defesa-avancada-rbac-hardening",
      tag: "Zero Trust",
      title: "Zero Trust em Camadas: CSP → RBAC → Prepared SQL → Resposta",
      text: "Nenhuma camada confia cegamente na anterior: CSP bloqueia scripts injetados no browser, RBAC restringe ações na API, Prepared Statements neutralizam SQL Injection e o SIEM aciona contenção.",
      note: "Defesa em profundidade assume que uma barreira pode falhar: mesmo se um filtro de tela escapar, o Prepared Statement impede que dados virem comando SQL.",
      changes: [
        ["+", "Cabeçalho CSP + cookie HttpOnly blindam a sessão no navegador"],
        ["+", "Matriz RBAC + Prepared Statements protegem API e banco"],
        ["+", "Playbook de incidente isola credencial comprometida e preserva evidências"],
      ],
      code: `// Prepared Statement: parâmetros nunca se misturam à árvore sintática SQL
await db.query("SELECT id, total FROM pedidos WHERE owner_id = $1 AND status = $2", [uid, st]);`,
    },
  ],
  partToStep: {
    "bad-payload": 0,
    "allow-gate": 0,
    "gate-401": 0,
    "gate-403": 0,
    "cia-core": 0,
    "secret-leak": 1,
    "git-scanner": 1,
    "pii-scrubber": 1,
    "clean-log": 1,
    "salt-cyl": 2,
    "scrypt-vault": 2,
    "hmac-seal": 2,
    "ssrf-shield": 2,
    "rate-limiter": 3,
    "idor-guard": 3,
    "nonroot-ctr": 3,
    "layer-csp": 4,
    "layer-rbac": 4,
    "layer-sql": 4,
    "ir-playbook": 4,
  },
};
