const pipeline = [
  { nome: "lint", ok: true },
  { nome: "test", ok: false },
  { nome: "build", ok: true },
  { nome: "deploy", ok: true },
];

function executarPipeline(etapas) {
  for (const etapa of etapas) {
    if (!etapa.ok) {
      console.log("[ERRO]", etapa.nome);
      return "FALHOU em " + etapa.nome;
    }
    console.log("[OK]", etapa.nome);
  }
  return "DEPLOY APROVADO";
}

console.log("Resultado:", executarPipeline(pipeline));
