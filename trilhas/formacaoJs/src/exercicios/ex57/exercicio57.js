// Exercício 57 — Agrupamento com Object.groupBy e reduce

const transacoes = [
  { categoria: 'Moradia', valor: 2200 },
  { categoria: 'Alimentação', valor: 450 },
  { categoria: 'Lazer', valor: 180 },
  { categoria: 'Moradia', valor: 250 },
  { categoria: 'Alimentação', valor: 180 }
];

// TODO: Agrupe as transações por categoria usando Object.groupBy ou reduce.
// TODO: Calcule quantidade e total de cada grupo e imprima ordenado por maior total.

console.log('Transações carregadas:', transacoes.length);
