// Exercício 15 — Pegadinha #2 (Caça-Bug) — Coerção Implícita ("10" + 5 vs "10" - 5)
const precoProdutoInput = "100";
const descontoInput = "15";
const freteInput = "20";

// 🐛 BUG: O '-' forçou número (85), mas o '+' concatenou 85 com "20" gerando "8520"!
// TODO: Converta os inputs explicitamente com Number() antes de calcular subtotalComDesconto e totalFinal.
const subtotalComDesconto = precoProdutoInput - descontoInput;
const totalFinal = subtotalComDesconto + freteInput;

console.log("Subtotal com desconto:", subtotalComDesconto);
console.log("Total final do pedido:", totalFinal);
console.log("Tipo do total:", typeof totalFinal);
