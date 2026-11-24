// Exercício 04 — Cache-Aside com TTL

const banco = {
  p1: "Teclado Mecânico",
  p2: "Monitor 4K",
};

function criarServicoCache(ttlMs) {
  const cache = new Map();
  let hits = 0;
  let misses = 0;

  function buscarProduto(id, agoraMs) {
    // TODO: implemente Cache-Aside verificando TTL (agoraMs < item.expiraEm)
    return { origem: "DB", valor: banco[id] };
  }

  function stats() {
    const total = hits + misses;
    const ratio = total === 0 ? 0 : Math.round((hits / total) * 100);
    return { hits, misses, ratio };
  }

  return { buscarProduto, stats };
}

const svc = criarServicoCache(500);
const consultas = [
  { t: 0, id: "p1" },
  { t: 100, id: "p1" },
  { t: 200, id: "p2" },
  { t: 600, id: "p1" },
];

for (const q of consultas) {
  const res = svc.buscarProduto(q.id, q.t);
  console.log(`t=${q.t}ms | ${q.id} -> ${res.origem} (${res.valor})`);
}

const st = svc.stats();
console.log(`Hits: ${st.hits} | Misses: ${st.misses} | Hit Ratio: ${st.ratio}%`);
