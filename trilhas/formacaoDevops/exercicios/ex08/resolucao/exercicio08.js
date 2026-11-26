const flags = {
  novo_checkout: { ambientesPermitidos: ["dev", "staging"] },
  modo_manutencao: { ambientesPermitidos: [] },
};

function podeAtivarFeature(feature, ambiente) {
  return Boolean(flags[feature]?.ambientesPermitidos.includes(ambiente));
}

for (const amb of ["dev", "staging", "prod"]) {
  console.log(`${amb}: ${podeAtivarFeature("novo_checkout", amb) ? "ATIVA" : "DESATIVADA"}`);
}
