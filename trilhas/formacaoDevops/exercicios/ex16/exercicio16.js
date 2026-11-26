// Exercício 16 — Pipeline CI Fail-Fast
const pipeline = [
  { nome: "lint", ok: true },
  { nome: "test", ok: false },
  { nome: "build", ok: true },
  { nome: "deploy", ok: true },
];

function executarPipeline(etapas) {
  // TODO: Percorra as etapas. Se ok, imprima "[OK] nome".
  // Se falhar, imprima "[ERRO] nome" e retorne "FALHOU em " + nome.
  return "DEPLOY APROVADO";
}

console.log("Resultado:", executarPipeline(pipeline));
