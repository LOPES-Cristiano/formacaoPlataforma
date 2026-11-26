// Exercício 18 — Pegadinha #3 (Caça-Bug) — NaN !== NaN e Number.isNaN
const precoConvertido = Number("R$ 49,90"); // Falha na conversão -> NaN
const cupomTexto = "PROMO10";

// 🐛 BUG 1: NaN === NaN dá sempre false!
// 🐛 BUG 2: isNaN() global força coerção de string para número!
// TODO: Substitua ambas as checagens abaixo por Number.isNaN(...).

if (precoConvertido === NaN) {
  console.log("Status do preço: Valor inválido detectado!");
} else {
  console.log("Status do preço: Preço aceito como R$ " + precoConvertido);
}

console.log("cupomTexto é literalmente o valor NaN?", isNaN(cupomTexto));
