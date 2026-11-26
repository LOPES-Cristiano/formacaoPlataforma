// Exercício 54 — Pegadinha #7 (Caça-Bug): for...of vs for...in em Arrays
// O código abaixo está com BUG! Ele usa for...in em um array que recebeu uma propriedade extra.

const fretes = [15, 25, 40];
fretes.moeda = "BRL"; // metadado anexado ao objeto array

let soma = 0;

// BUG: for...in percorre chaves em string ("0", "1", "2", "moeda") em vez dos valores!
for (const item in fretes) {
  console.log(`Entrega: R$ ${item}`);
  soma += item;
}

console.log(`Total (${fretes.moeda}): R$ ${soma}`);
