// Exercício 07 — Sharding & Consistent Hashing

function escolherNoNoAnel(posicaoChave, nosOrdenados) {
  // TODO: retorne o id do primeiro nó com pos >= posicaoChave (ou dê a volta para o primeiro)
  return nosOrdenados[0].id;
}

const chaves = [15, 70, 140, 210, 290, 350];

// 1) Hash modular simples: chave % N
let movidasMod = 0;
for (const k of chaves) {
  if (k % 3 !== k % 4) movidasMod++;
}

// 2) Consistent Hashing no anel 0..359
const anel3 = [
  { id: "S1", pos: 60 },
  { id: "S2", pos: 180 },
  { id: "S3", pos: 300 },
];
const anel4 = [
  { id: "S1", pos: 60 },
  { id: "S4", pos: 150 }, // novo servidor inserido no anel
  { id: "S2", pos: 180 },
  { id: "S3", pos: 300 },
];

let movidasAnel = 0;
for (const k of chaves) {
  if (escolherNoNoAnel(k, anel3) !== escolherNoNoAnel(k, anel4)) {
    movidasAnel++;
  }
}

console.log(`Modulo (3 -> 4 nós): ${movidasMod} de ${chaves.length} chaves movidas`);
console.log(`Consistent Ring (3 -> 4 nós): ${movidasAnel} de ${chaves.length} chaves movidas`);
