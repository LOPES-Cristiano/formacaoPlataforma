// Exercício 03 — Pegadinha Clássica de Deploy (Caça-Bug): 127.0.0.1 vs 0.0.0.0 Dentro do Container
function configurarServidor(porta, emContainer) {
  // BUG ATUAL: escutar sempre em 127.0.0.1 impede conexões externas ao container!
  // TODO: Use "0.0.0.0" quando emContainer for true, e "127.0.0.1" quando for false
  const host = "127.0.0.1";
  return { host, porta };
}

function aceitaTrafegoExterno(config) {
  // TODO: Retorne true apenas se config.host === "0.0.0.0"
  return false;
}

const dev = configurarServidor(3000, false);
const container = configurarServidor(3000, true);

console.log(`Dev local -> ${dev.host}:${dev.porta} | externo=${aceitaTrafegoExterno(dev)}`);
console.log(`Container Docker -> ${container.host}:${container.porta} | externo=${aceitaTrafegoExterno(container)}`);
