// Exercício 58 — Desafio de Laços: Conciliador de Parcelas e Inadimplência

const parcelas = [
  { numero: 1, valor: 500.0, diasAtraso: 0, status: "PAGA" },
  { numero: 2, valor: 500.0, diasAtraso: 5, status: "ABERTA" },
  { numero: 3, valor: 500.0, diasAtraso: 0, status: "CANCELADA" },
  { numero: 4, valor: 800.0, diasAtraso: 12, status: "ABERTA" },
  { numero: 5, valor: 800.0, diasAtraso: 0, status: "ABERTA" },
];

let totalRecebido = 0;
let totalEmAberto = 0;
let totalEncargos = 0;
let qtdInadimplentes = 0;

// TODO: Processe as parcelas conforme as regras de negócio e imprima o extrato + resumo final
