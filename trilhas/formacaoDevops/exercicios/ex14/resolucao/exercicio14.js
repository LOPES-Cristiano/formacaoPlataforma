function promoverDeploy(estadoAtual, greenSaudavel) {
  if (greenSaudavel) {
    return { ativo: "green", rollback: false };
  }
  return { ativo: estadoAtual.ativo, rollback: true };
}

const inicial = { ativo: "blue" };
const t1 = promoverDeploy(inicial, false);
const t2 = promoverDeploy(inicial, true);

console.log(`Tentativa 1 (falha): ativo=${t1.ativo} rollback=${t1.rollback}`);
console.log(`Tentativa 2 (ok): ativo=${t2.ativo} rollback=${t2.rollback}`);
