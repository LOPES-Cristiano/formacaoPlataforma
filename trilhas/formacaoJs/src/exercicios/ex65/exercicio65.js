// Exercício 65 — Pegadinha #9 (Caça-Bug): .sort() Lexicográfico vs (a, b) => a - b e .toSorted()
// BUG: O código abaixo ordena números como texto e destrói a ordem cronológica original!

const latenciasMs = [100, 25, 3, 10, 2];
const servicos = [
  { nome: "Autenticacao", ms: 45 },
  { nome: "CacheRedis", ms: 8 },
  { nome: "Pagamentos", ms: 120 },
];

// BUG 1 e 2: .sort() sem comparador ordena lexicograficamente E muta latenciasMs!
const crescente = latenciasMs.sort();
const decrescente = latenciasMs.reverse();

// BUG 3: servicos ainda não foi ordenado por menor ms sem mutar o original
const porVelocidade = servicos;

console.log(`Ordem cronologica intacta: ${latenciasMs.join(", ")}`);
console.log(`Crescente: ${crescente.join(", ")}`);
console.log(`Decrescente: ${decrescente.join(", ")}`);
console.log(`Mais rapido: ${porVelocidade[0].nome} (${porVelocidade[0].ms}ms)`);
