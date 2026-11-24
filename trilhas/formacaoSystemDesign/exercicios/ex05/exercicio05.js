// Exercício 05 — CDN & Edge Caching

const latenciaEdge = { BR: 18, EU: 14, JP: 12 };
const latenciaOrigem = { BR: 185, EU: 130, JP: 240 };
const cacheEdge = new Set();

function resolverRequisicaoCdn(regiaoUsuario, caminho) {
  // TODO: se estiver em cacheEdge retorne EDGE; senão aqueça o cache e retorne ORIGIN
  return { origem: "ORIGIN", latenciaMs: 0 };
}

const eventos = [
  ["BR", "/hero.webp"],
  ["BR", "/hero.webp"],
  ["EU", "/hero.webp"],
  ["JP", "/app.js"],
  ["JP", "/app.js"],
];

for (const [regiao, caminho] of eventos) {
  const res = resolverRequisicaoCdn(regiao, caminho);
  console.log(`${regiao} ${caminho} -> ${res.origem} (${res.latenciaMs}ms)`);
}
