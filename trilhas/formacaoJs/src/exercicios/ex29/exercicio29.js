// Exercício 29 — Optional Chaining (?.) + Nullish Coalescing (??)
const pedidoFisico = {
  id: 10,
  entrega: {
    endereco: { cidade: "Curitiba" }
  }
};

const pedidoDigital = {
  id: 11,
  entrega: null
};

// TODO: 1. Leia a cidade de pedidoFisico e pedidoDigital usando ?. e fallback ?? "Entrega digital (sem frete físico)"
// TODO: 2. Chame pedidoDigital.emitirEtiquetaCorreios?.() com fallback ?? "Etiqueta dispensada"
// TODO: 3. Exiba as três linhas conforme o README
