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
  // Passo 0 · Árvore FHS & Terminal CLI
  {
    id: "root-node",
    kind: "cyl",
    tone: "brand",
    steps: 32,
    bevel: 0.7,
    knurl: 20,
    label: "/",
    labelSize: 10.5,
    ariaLabel: "Diretório raiz / do sistema Unix",
    enter: (p) => ({ z: p.z + 34 }),
  },
  {
    id: "dir-etc",
    kind: "slab",
    tone: "mid",
    r: 3,
    bevel: 0.7,
    label: "/etc",
    labelSize: 7.4,
    ariaLabel: "Diretório /etc de configurações",
    enter: sinkTo(BZ),
  },
  {
    id: "dir-var",
    kind: "slab",
    tone: "warn",
    r: 3,
    bevel: 0.7,
    label: "/var",
    labelSize: 7.4,
    ariaLabel: "Diretório /var de logs e dados variáveis",
    enter: sinkTo(BZ),
  },
  {
    id: "dir-home",
    kind: "slab",
    tone: "ok",
    r: 3,
    bevel: 0.7,
    label: "/home",
    labelSize: 7.2,
    ariaLabel: "Diretório /home de trabalho do usuário",
    enter: sinkTo(BZ),
  },
  {
    id: "bash-term",
    kind: "slab",
    tone: "ink",
    r: 6,
    bevel: 1.1,
    ariaLabel: "Console Bash interativo",
    enter: () => ({ h: 0 }),
  },
  {
    id: "bash-screen",
    kind: "slab",
    tone: "screen",
    r: 2.5,
    steps: 4,
    label: "BASH",
    labelSize: 8.5,
    bias: 18,
    ariaLabel: "Tela do shell Bash navegando na árvore",
    enter: sinkTo(BZ),
  },
  {
    id: "bash-cursor",
    kind: "slab",
    tone: "ok",
    r: 0.6,
    steps: 2,
    blink: true,
    bias: 22,
    enter: () => ({ w: 0 }),
  },

  // Passo 1 · Filtros, Streams & Pipes
  {
    id: "stage-cat",
    kind: "slab",
    tone: "mid",
    r: 3.5,
    bevel: 0.8,
    label: "CAT",
    labelSize: 7.8,
    ariaLabel: "Leitura de stream de log com cat",
    enter: sinkTo(BZ),
  },
  {
    id: "stage-grep",
    kind: "slab",
    tone: "brand",
    r: 4,
    bevel: 0.9,
    hatch: true,
    label: "GREP",
    labelSize: 7.5,
    ariaLabel: "Filtro grep ERROR no stdin",
    enter: () => ({ h: 0 }),
  },
  {
    id: "stage-awk",
    kind: "slab",
    tone: "ink",
    r: 3.5,
    bevel: 0.9,
    label: "AWK",
    labelSize: 7.6,
    dots: { cols: 2, rows: 2, gap: 11, glow: true },
    ariaLabel: "Transformação e contagem com awk e sort",
    enter: sinkTo(BZ),
  },
  {
    id: "stage-out",
    kind: "slab",
    tone: "ok",
    r: 3.5,
    bevel: 0.8,
    glow: true,
    label: "> OUT",
    labelSize: 7.2,
    ariaLabel: "Arquivo final gerado por redirecionamento stdout >",
    enter: sinkTo(BZ),
  },
  {
    id: "stderr-drain",
    kind: "slab",
    tone: "danger",
    r: 2.5,
    bevel: 0.6,
    label: "2>ERR",
    labelSize: 6.5,
    ariaLabel: "Canal separado stderr 2>",
    enter: sinkTo(BZ),
  },

  // Passo 2 · Permissões chmod 750 & Scripting
  {
    id: "perm-user",
    kind: "slab",
    tone: "ok",
    r: 3.5,
    bevel: 0.8,
    glow: true,
    dots: { cols: 3, rows: 1, gap: 12, glow: true },
    label: "U:7 rwx",
    labelSize: 6.8,
    ariaLabel: "Permissão User 7 (rwx: leitura, escrita e execução)",
    enter: () => ({ h: 0 }),
  },
  {
    id: "perm-group",
    kind: "slab",
    tone: "brand",
    r: 3.5,
    bevel: 0.8,
    dots: { cols: 3, rows: 1, gap: 12 },
    label: "G:5 r-x",
    labelSize: 6.8,
    ariaLabel: "Permissão Group 5 (r-x: leitura e execução)",
    enter: () => ({ h: 0 }),
  },
  {
    id: "perm-other",
    kind: "slab",
    tone: "danger",
    r: 3.5,
    bevel: 0.8,
    hatch: true,
    label: "O:0 ---",
    labelSize: 6.8,
    ariaLabel: "Permissão Other 0 (---: bloqueado para terceiros)",
    enter: () => ({ h: 0 }),
  },
  {
    id: "script-cart",
    kind: "slab",
    tone: "ink",
    r: 4.5,
    bevel: 1,
    label: "RUN.SH",
    labelSize: 7.5,
    ariaLabel: "Script Bash automatizado destravado para execução",
    enter: sinkTo(BZ),
  },
  {
    id: "script-led",
    kind: "cyl",
    tone: "ok",
    steps: 24,
    bevel: 0.5,
    knurl: 16,
    glow: true,
    spring: BOUNCY,
    ariaLabel: "Sinalizador de execução limpa exit 0",
    enter: (p) => ({ z: p.z + 32 }),
  },

  // Passo 3 · Cron, Backup tar.gz & SHA-256
  {
    id: "cron-dial",
    kind: "cyl",
    tone: "brand",
    steps: 32,
    bevel: 0.7,
    knurl: 24,
    glow: true,
    label: "CRON",
    labelSize: 7.5,
    ariaLabel: "Agendador periódico crontab",
    enter: (p) => ({ z: p.z + 34 }),
  },
  {
    id: "tar-box",
    kind: "slab",
    tone: "mid",
    r: 4,
    bevel: 0.9,
    hatch: true,
    label: "TAR.GZ",
    labelSize: 7.4,
    ariaLabel: "Pacote de backup compactado .tar.gz",
    enter: sinkTo(BZ),
  },
  {
    id: "sha-seal",
    kind: "cyl",
    tone: "ok",
    steps: 30,
    bevel: 0.6,
    knurl: 20,
    glow: true,
    spring: BOUNCY,
    label: "SHA256",
    labelSize: 6.8,
    ariaLabel: "Selo criptográfico de integridade SHA-256",
    enter: (p) => ({ z: p.z + 40 }),
  },
  {
    id: "forensic-log",
    kind: "slab",
    tone: "ink",
    r: 4,
    bevel: 0.9,
    label: "AUDIT",
    labelSize: 7.2,
    dots: { cols: 2, rows: 3, gap: 12, glow: true },
    ariaLabel: "Inspeção forense de logs de incidente",
    enter: () => ({ h: 0 }),
  },
];

const POSES: Group[] = [
  // 0 · Árvore /etc /var & CLI
  {
    "root-node": { x: 74, y: 28, w: 42, d: 42, z: BZ, h: 28, delay: 0 },
    "dir-etc": { x: 20, y: 108, w: 46, d: 42, z: BZ, h: 22, delay: 90 },
    "dir-var": { x: 76, y: 108, w: 46, d: 42, z: BZ, h: 26, delay: 140 },
    "dir-home": { x: 132, y: 108, w: 48, d: 42, z: BZ, h: 22, delay: 190 },
    "bash-term": { x: 196, y: 54, w: 82, d: 96, z: BZ, h: 22, delay: 120 },
    "bash-screen": { x: 204, y: 62, w: 66, d: 64, z: BZ + 22, h: 1.5, delay: 200 },
    "bash-cursor": { x: 212, y: 112, w: 14, d: 5, z: BZ + 23.5, h: 1, delay: 320 },
  },

  // 1 · Filtros & Pipes
  {
    "stage-cat": { x: 18, y: 82, w: 50, d: 48, z: BZ, h: 26, delay: 0 },
    "stage-grep": { x: 86, y: 78, w: 54, d: 56, z: BZ, h: 36, delay: 80 },
    "stderr-drain": { x: 92, y: 148, w: 42, d: 28, z: BZ, h: 14, delay: 180 },
    "stage-awk": { x: 158, y: 82, w: 52, d: 48, z: BZ, h: 30, delay: 160 },
    "stage-out": { x: 228, y: 84, w: 50, d: 44, z: BZ, h: 22, g: 1, delay: 250 },
  },

  // 2 · Permissões chmod 750 & Script .sh
  {
    "perm-user": { x: 22, y: 68, w: 54, d: 62, z: BZ, h: 36, g: 1, delay: 0 },
    "perm-group": { x: 88, y: 68, w: 54, d: 62, z: BZ, h: 28, delay: 90 },
    "perm-other": { x: 154, y: 68, w: 54, d: 62, z: BZ, h: 14, delay: 180 },
    "script-cart": { x: 224, y: 64, w: 56, d: 70, z: BZ, h: 44, delay: 240 },
    "script-led": { x: 240, y: 146, w: 24, d: 24, z: BZ, h: 10, g: 1, delay: 360 },
  },

  // 3 · Automação Cron, Backup & Forense
  {
    "cron-dial": { x: 22, y: 76, w: 54, d: 54, z: BZ, h: 26, g: 1, delay: 0 },
    "tar-box": { x: 96, y: 74, w: 62, d: 58, z: BZ, h: 36, delay: 90 },
    "sha-seal": { x: 174, y: 82, w: 42, d: 42, z: BZ, h: 22, g: 1, delay: 210 },
    "forensic-log": { x: 230, y: 66, w: 50, d: 74, z: BZ, h: 30, delay: 280 },
  },
];

const WIRES: WireDef[] = [
  // Passo 0
  {
    id: "w-root-etc",
    points: [
      [95, 70, BZ + 0.6],
      [95, 88, BZ + 0.6],
      [43, 88, BZ + 0.6],
      [43, 108, BZ + 0.6],
    ],
    steps: [0],
    tone: "ink",
  },
  {
    id: "w-root-var",
    points: [
      [95, 70, BZ + 0.6],
      [99, 108, BZ + 0.6],
    ],
    steps: [0],
    tone: "warn",
  },
  {
    id: "w-root-home",
    points: [
      [95, 70, BZ + 0.6],
      [95, 88, BZ + 0.6],
      [156, 88, BZ + 0.6],
      [156, 108, BZ + 0.6],
    ],
    steps: [0],
    tone: "ok",
  },
  {
    id: "w-home-bash",
    points: [
      [180, 129, BZ + 0.6],
      [196, 129, BZ + 0.6],
    ],
    steps: [0],
    tone: "brand",
  },

  // Passo 1
  {
    id: "w-pipe-1",
    points: [
      [68, 106, BZ + 0.6],
      [86, 106, BZ + 0.6],
    ],
    steps: [1],
    tone: "brand",
  },
  {
    id: "w-pipe-stderr",
    points: [
      [113, 134, BZ + 0.6],
      [113, 148, BZ + 0.6],
    ],
    steps: [1],
    tone: "danger",
  },
  {
    id: "w-pipe-2",
    points: [
      [140, 106, BZ + 0.6],
      [158, 106, BZ + 0.6],
    ],
    steps: [1],
    tone: "brand",
  },
  {
    id: "w-redir-out",
    points: [
      [210, 106, BZ + 0.6],
      [228, 106, BZ + 0.6],
    ],
    steps: [1],
    tone: "ok",
  },

  // Passo 2
  {
    id: "w-perm-ug",
    points: [
      [76, 99, BZ + 0.6],
      [88, 99, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },
  {
    id: "w-perm-go",
    points: [
      [142, 99, BZ + 0.6],
      [154, 99, BZ + 0.6],
    ],
    steps: [2],
    tone: "brand",
  },
  {
    id: "w-perm-exec",
    points: [
      [208, 99, BZ + 0.6],
      [224, 99, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },
  {
    id: "w-script-led",
    points: [
      [252, 134, BZ + 0.6],
      [252, 146, BZ + 0.6],
    ],
    steps: [2],
    tone: "ok",
  },

  // Passo 3
  {
    id: "w-cron-tar",
    points: [
      [76, 103, BZ + 0.6],
      [96, 103, BZ + 0.6],
    ],
    steps: [3],
    tone: "brand",
  },
  {
    id: "w-tar-sha",
    points: [
      [158, 103, BZ + 0.6],
      [174, 103, BZ + 0.6],
    ],
    steps: [3],
    tone: "ok",
  },
  {
    id: "w-sha-audit",
    points: [
      [216, 103, BZ + 0.6],
      [230, 103, BZ + 0.6],
    ],
    steps: [3],
    tone: "ink",
  },
];

const CALLOUTS: CalloutDef[] = [
  // Passo 0
  { id: "lx0-root", part: "root-node", text: "raiz / unificada", tone: "brand", steps: [0], stem: 22 },
  { id: "lx0-var", part: "dir-var", text: "/var/log · logs vivos", tone: "warn", steps: [0], stem: 20 },
  { id: "lx0-bash", part: "bash-screen", text: "pwd · ls -la · cd", tone: "ok", steps: [0], stem: 24 },

  // Passo 1
  { id: "lx1-grep", part: "stage-grep", text: "pipe | filtra ERROR", tone: "brand", steps: [1], stem: 26 },
  { id: "lx1-awk", part: "stage-awk", text: "awk · sort · uniq -c", tone: "ink", steps: [1], stem: 22 },
  { id: "lx1-out", part: "stage-out", text: "stdout > relatório", tone: "ok", steps: [1], stem: 20 },

  // Passo 2
  { id: "lx2-usr", part: "perm-user", text: "chmod 750 · rwxr-x---", tone: "ok", steps: [2], stem: 24 },
  { id: "lx2-oth", part: "perm-other", text: "other 0 · bloqueado", tone: "danger", steps: [2], stem: 20 },
  { id: "lx2-sh", part: "script-cart", text: "set -euo pipefail", tone: "brand", steps: [2], stem: 24 },

  // Passo 3
  { id: "lx3-cron", part: "cron-dial", text: "0 2 * * * · crontab", tone: "brand", steps: [3], stem: 22 },
  { id: "lx3-sha", part: "sha-seal", text: "sha256sum íntegro ✓", tone: "ok", steps: [3], stem: 24 },
  { id: "lx3-log", part: "forensic-log", text: "forense em auth.log", tone: "ink", steps: [3], stem: 20 },
];

export const LINUX_TERMINAL_BENCH: TrackBenchSpec = {
  slug: "linux-terminal",
  benchTitle: "Bancada Unix / Bash · Pipes, Permissões & Automação",
  benchSubtitle:
    "Navegação na árvore FHS a partir do /, composição de streams com pipes, bits rwx octais e rotinas cron auditáveis",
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
      topicId: "primeiros-passos-cli",
      tag: "Árvore /etc /var",
      title: "Hierarquia Unificada a partir do / e Navegação CLI",
      text: "No Linux não existem letras C: ou D:: toda a árvore nasce na raiz /, separando configurações estáticas em /etc, logs vivos em /var/log e arquivos de trabalho em /home.",
      note: "Saber onde cada coisa mora evita caça às cegas em incidentes: quando um serviço cai em produção, /etc mostra como ele foi configurado e /var/log revela por que parou.",
      changes: [
        ["+", "Árvore FHS parte do nó raiz / para /etc, /var e /home"],
        ["+", "Terminal Bash navega com caminhos absolutos e relativos"],
        ["~", "Inspeção segura de arquivos sem interface gráfica"],
      ],
      code: `pwd && ls -la /etc/nginx
cd /var/log && tail -n 20 syslog`,
    },
    {
      topicId: "filtros-pipes",
      tag: "Pipes | grep",
      title: "Esteira Unix: stdin, Pipes |, grep, awk e Redirecionamento",
      text: "Cada ferramenta faz uma única tarefa e passa o texto adiante pelo cabo |: o cat lê o log bruto, o grep retém apenas linhas ERROR, o awk/sort agrega causas e o > grava o laudo.",
      note: "Repare no dreno lateral 2>ERR: stdout (1) e stderr (2) correm em dutos separados para que mensagens de erro nunca poluam o relatório final.",
      changes: [
        ["+", "Conectores | encadeiam cat → grep → awk/sort sem arquivos temporários"],
        ["+", "Dreno 2> isola falhas de permissão fora do fluxo principal"],
        ["+", "Redirecionador > persiste o ranking limpo em arquivo"],
      ],
      code: `cat /var/log/app.log 2>/dev/null \\
  | grep "ERROR" \\
  | awk '{print $5}' | sort | uniq -c | sort -nr > top-erros.txt`,
    },
    {
      topicId: "permissoes-scripting",
      tag: "chmod 750",
      title: "Chaves Octais rwx (chmod 750) e Shell Script Seguro",
      text: "As três bancadas de bits controlam quem toca no script: User (7 = rwx) edita e roda, Group (5 = r-x) apenas executa e Other (0 = ---) fica totalmente barrado.",
      note: "Nunca use chmod 777 para 'fazer funcionar': qualquer processo comprometido na máquina ganharia escrita no seu script automatizado e injetaria comandos.",
      changes: [
        ["+", "Chaves U:7, G:5 e O:0 aplicam menor privilégio com chmod 750"],
        ["+", "Cabeçalho set -euo pipefail aborta o script no primeiro erro"],
        ["~", "Rotina manual repetitiva encapsulada em RUN.SH auditável"],
      ],
      code: `#!/usr/bin/env bash
set -euo pipefail
chmod 750 /opt/ops/run.sh && /opt/ops/run.sh`,
    },
    {
      topicId: "automacao-forense-backup",
      tag: "Cron & SHA256",
      title: "Agendamento Cron, Backup .tar.gz e Selo SHA-256",
      text: "O relógio CRON dispara de madrugada, empacota os dados críticos em .tar.gz, carimba o hash SHA-256 contra corrupção silenciosa e cruza tentativas suspeitas em auth.log.",
      note: "Backup sem checksum e sem teste de restauração é só esperança: o selo SHA-256 garante matematicamente que nenhum bit do arquivo foi adulterado ou truncado.",
      changes: [
        ["+", "Agendador crontab executa backup sem intervenção humana"],
        ["+", "Selo sha256sum comprova integridade bit a bit do .tar.gz"],
        ["+", "Auditoria forense correlaciona IPs e falhas no log de segurança"],
      ],
      code: `# crontab: todo dia às 02:00
0 2 * * * tar -czf /bkp/db.tar.gz /var/lib/app && sha256sum /bkp/db.tar.gz > /bkp/db.sha256`,
    },
  ],
  partToStep: {
    "root-node": 0,
    "dir-etc": 0,
    "dir-var": 0,
    "dir-home": 0,
    "bash-term": 0,
    "bash-screen": 0,
    "bash-cursor": 0,
    "stage-cat": 1,
    "stage-grep": 1,
    "stage-awk": 1,
    "stage-out": 1,
    "stderr-drain": 1,
    "perm-user": 2,
    "perm-group": 2,
    "perm-other": 2,
    "script-cart": 2,
    "script-led": 2,
    "cron-dial": 3,
    "tar-box": 3,
    "sha-seal": 3,
    "forensic-log": 3,
  },
};
