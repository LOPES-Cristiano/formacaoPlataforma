// Exercício 81 — Concorrência com Promise.all e Promise.allSettled

const consultarPreco = () => new Promise((r) => setTimeout(() => r(250), 20));
const consultarFrete = () => new Promise((r) => setTimeout(() => r(25), 15));
const consultarPrazo = () => new Promise((r) => setTimeout(() => r("3 dias uteis"), 5));

function enviarCanal(canal, deveFalhar) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (deveFalhar) reject(new Error(`Gateway ${canal} indisponivel`));
      else resolve(`${canal} entregue`);
    }, 10);
  });
}

async function executar() {
  // TODO 1: Use Promise.all para consultar preço, frete e prazo simultaneamente


  // TODO 2: Use Promise.allSettled para disparar Email (ok), SMS (falha) e Push (ok) e liste o status de cada um
}

executar();
