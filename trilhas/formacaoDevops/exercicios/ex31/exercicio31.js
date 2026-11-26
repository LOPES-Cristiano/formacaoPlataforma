// Exercício 31 — Blue-Green Deploy Switch
function alternarTrafego(estado) {
  // TODO: Identifique o destino oposto ao ativo, valide healthy e faça o switch
  return { sucesso: false, ativo: estado.ativo, motivo: "NAO_IMPLEMENTADO" };
}

const estado = {
  ativo: "blue",
  ambientes: {
    blue: { versao: "v1.9.0", healthy: true },
    green: { versao: "v2.0.0", healthy: false },
  },
};

const t1 = alternarTrafego(estado);
console.log(`Tentativa 1: sucesso=${t1.sucesso} ativo=${t1.ativo} motivo=${t1.motivo}`);

estado.ambientes.green.healthy = true;
const t2 = alternarTrafego(estado);
console.log(`Tentativa 2: sucesso=${t2.sucesso} ativo=${t2.ativo} versao=${t2.versao}`);

const rb = alternarTrafego(estado);
console.log(`Rollback: sucesso=${rb.sucesso} ativo=${rb.ativo} versao=${rb.versao}`);
