// Exercício 19 — Pegadinha #4 (Caça-Bug) — Ponto Flutuante (0.1 + 0.2) e Centavos
const itemA = 0.1;
const itemB = 0.2;
const valorPago = 0.3;

// 🐛 BUG: 0.1 + 0.2 gera 0.30000000000000004 e reprova o pagamento exato do cliente!
// TODO: Refatore para calcular e comparar usando inteiros em centavos (Math.round(x * 100))
// e exiba as 3 linhas pedidas no README.
const totalCompra = itemA + itemB;
console.log("Soma bruta:", totalCompra);
console.log("Pagamento quitado?", totalCompra === valorPago);
