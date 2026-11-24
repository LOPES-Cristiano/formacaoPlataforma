// Exercício 03 — Contas de Guardanapo (Back-of-the-Envelope)

function estimarSistema({ dau, reqPorUsuarioDia, rpsPorServidor, kbPorRegistro }) {
  // TODO: calcule mediaRps, picoRps, servidores (+30% folga) e armazenamentoGbAno
  const mediaRps = 0;
  const picoRps = 0;
  const servidores = 0;
  const armazenamentoGbAno = 0;

  return { mediaRps, picoRps, servidores, armazenamentoGbAno };
}

const est = estimarSistema({
  dau: 10_000_000,
  reqPorUsuarioDia: 20,
  rpsPorServidor: 1000,
  kbPorRegistro: 1,
});

console.log(`Media: ${est.mediaRps} req/s`);
console.log(`Pico (3x): ${est.picoRps} req/s`);
console.log(`Servidores (+30%): ${est.servidores}`);
console.log(`Armazenamento/ano: ${est.armazenamentoGbAno} GB`);
