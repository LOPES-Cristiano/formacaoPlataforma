// Exercício 01 — Anatomia de um Processo e Exit Codes (0 Sucesso vs 1 Falha no Pipeline)
function calcularExitCode(testesPassaram, errosLint) {
  // TODO: Retorne 0 somente se testesPassaram === true e errosLint === 0; senão retorne 1
  return -1;
}

function decidirStatusPipeline(exitCode) {
  // TODO: Retorne "PIPELINE VERDE (AVANCAR)" se exitCode === 0,
  // ou "PIPELINE VERMELHO (BLOQUEAR DEPLOY)" caso contrário
  return "";
}

const execucoes = [
  { nome: "Run 1", testesPassaram: true, errosLint: 0 },
  { nome: "Run 2", testesPassaram: false, errosLint: 0 },
  { nome: "Run 3", testesPassaram: true, errosLint: 3 },
];

for (const run of execucoes) {
  const code = calcularExitCode(run.testesPassaram, run.errosLint);
  console.log(`${run.nome} -> exitCode=${code} | ${decidirStatusPipeline(code)}`);
}
