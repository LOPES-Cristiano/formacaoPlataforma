// Exercício 14 — Blue-Green Deploy
function promoverDeploy(estadoAtual, greenSaudavel) {
  // TODO: Se greenSaudavel for true, retorne { ativo: "green", rollback: false }.
  // Caso contrário, mantenha estadoAtual.ativo e retorne rollback: true.
  return { ativo: estadoAtual.ativo, rollback: false };
}

const inicial = { ativo: "blue" };
const t1 = promoverDeploy(inicial, false);
const t2 = promoverDeploy(inicial, true);

console.log(`Tentativa 1 (falha): ativo=${t1.ativo} rollback=${t1.rollback}`);
console.log(`Tentativa 2 (ok): ativo=${t2.ativo} rollback=${t2.rollback}`);
