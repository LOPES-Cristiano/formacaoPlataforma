// Exercício 58 — Validador de Schema Simples

const schemaUsuario = {
  nome: { tipo: 'string', obrigatorio: true, min: 2 },
  idade: { tipo: 'number', obrigatorio: true, min: 18, max: 120 },
  ativo: { tipo: 'boolean', obrigatorio: false }
};

function validar(dados, schema) {
  const erros = [];
  // TODO: Percorra Object.entries(schema) validando obrigatorio, typeof, min e max
  // (para string use .length; para number use o valor numérico).
  return { valido: erros.length === 0, erros };
}

console.log(validar({ nome: 'Ana', idade: 28, ativo: true }, schemaUsuario));
console.log(validar({ nome: '', idade: 15 }, schemaUsuario));
