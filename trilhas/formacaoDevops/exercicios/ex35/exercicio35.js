// Exercício 35 — Cálculo de SLO & Error Budget (SRE)
function calcularSlo({ totalRequisicoes, requisicoesErro, sloAlvo }) {
  // TODO: Calcule sli (2 casas), budgetConsumidoPct (1 casa) e status ("DEPLOY_LIBERADO" | "FREEZE_ATIVADO")
  return { sli: 0, budgetConsumidoPct: 0, status: "FREEZE_ATIVADO" };
}

const a = calcularSlo({ totalRequisicoes: 10000, requisicoesErro: 4, sloAlvo: 99.9 });
const b = calcularSlo({ totalRequisicoes: 10000, requisicoesErro: 15, sloAlvo: 99.9 });

console.log(`API A: SLI=${a.sli}% | Budget=${a.budgetConsumidoPct}% | ${a.status}`);
console.log(`API B: SLI=${b.sli}% | Budget=${b.budgetConsumidoPct}% | ${b.status}`);
