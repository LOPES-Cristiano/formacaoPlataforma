// Exercício 02 — Ambientes e Feature Flags
const flags = {
  novo_checkout: { ambientesPermitidos: ["dev", "staging"] },
  modo_manutencao: { ambientesPermitidos: [] },
};

function podeAtivarFeature(feature, ambiente) {
  // TODO: Retorne true se a feature existir e permitir o ambiente informado
  return false;
}

for (const amb of ["dev", "staging", "prod"]) {
  console.log(`${amb}: ${podeAtivarFeature("novo_checkout", amb) ? "ATIVA" : "DESATIVADA"}`);
}
