// Exercício 02 — Balanceamento de Carga (Round-Robin + Health Check)

function criarBalanceador(servidores) {
  let cursor = 0;

  return {
    proximoServidor() {
      // TODO: filtre apenas servidores saudáveis e aplique Round-Robin
      return null;
    },
  };
}

const pool = [
  { id: "api-1", saudavel: true },
  { id: "api-2", saudavel: true },
  { id: "api-3", saudavel: true },
];

const lb = criarBalanceador(pool);

for (let i = 1; i <= 4; i++) {
  console.log(`Req ${i} -> ${lb.proximoServidor()}`);
}

pool[1].saudavel = false;
console.log("[Health Check] api-2 ficou indisponível");

for (let i = 5; i <= 6; i++) {
  console.log(`Req ${i} -> ${lb.proximoServidor()}`);
}
