// Exercício 02 — stdout vs stderr: Separando Saída Padrão de Fluxo de Erros
function rotearEventos(eventos) {
  const stdout = [];
  const stderr = [];

  // TODO: Percorra eventos; envie nivel === "INFO" para stdout e "WARN"/"ERROR" para stderr
  // Formato de cada entrada: "[NIVEL] mensagem"

  return { stdout, stderr };
}

const eventos = [
  { nivel: "INFO", mensagem: "Servidor iniciado" },
  { nivel: "WARN", mensagem: "Memoria em 82%" },
  { nivel: "INFO", mensagem: "Job concluido" },
  { nivel: "ERROR", mensagem: "Timeout no Redis" },
];

const resultado = rotearEventos(eventos);
console.log(`STDOUT (${resultado.stdout.length}): ${resultado.stdout.join(" | ")}`);
console.log(`STDERR (${resultado.stderr.length}): ${resultado.stderr.join(" | ")}`);
