// Exercício 71 — Encadeamento Declarativo (Method Chaining) em Coleções de Objetos

const transacoes = [
  { id: 1, cliente: "Empresa Alfa", valorBruto: 1000, taxa: 0.05, status: "APROVADA" },
  { id: 2, cliente: "Loja Beta", valorBruto: 80, taxa: 0.02, status: "APROVADA" },
  { id: 3, cliente: "Grupo Gama", valorBruto: 2500, taxa: 0.04, status: "ESTORNADA" },
  { id: 4, cliente: "Studio Delta", valorBruto: 1500, taxa: 0.03, status: "APROVADA" },
  { id: 5, cliente: "Tech Epsilon", valorBruto: 600, taxa: 0.05, status: "APROVADA" },
];

// TODO 1: Construa rankingLiquido encadeando .filter(), .map() e .toSorted()


// TODO 2: Imprima o ranking numerado e a Receita liquida qualificada somada com .reduce()
