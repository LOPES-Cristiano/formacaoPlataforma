// Exercício 53 — Controle com break e continue

const logs = [
  "INFO: Servidor iniciado",
  "   ",
  "WARN: Latencia elevada",
  "",
  "INFO: Backup agendado",
  "FATAL: Falha de conexao com o banco",
  "INFO: Este log nao deve aparecer",
];

let processados = 0;
let ignorados = 0;

// TODO: Percorra os logs usando continue para linhas em branco e break ao encontrar "FATAL:"
