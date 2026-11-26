// Exercício 06 — Mapeando Dados Sensíveis: Diferenciando PII (LGPD) de Segredos de Infraestrutura
function classificarCampo(nomeCampo) {
  // TODO: Classifique em PII ("MASCARAR"), SECRET ("OMITIR_E_ROTACIONAR") ou PUBLICO ("PERMITIDO")
  return { categoria: "", politicaLog: "" };
}

for (const campo of ["cpf", "stripe_api_key", "regiao"]) {
  const info = classificarCampo(campo);
  console.log(`${campo} -> ${info.categoria} (${info.politicaLog})`);
}
