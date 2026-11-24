// Exercício 56 — Currying e Pipeline Funcional

const pipe = (...fns) => (valorInicial) => {
  // TODO: Aplique cada função em sequência usando reduce.
  return valorInicial;
};

// TODO: Crie as funções currificadas aplicarDesconto(percentual), somarTaxa(taxa) e formatarMoeda(valor).

// TODO: Combine todas em um pipeline calcularPrecoFinal e teste com 200 e 100.
console.log('Teste pipe:', pipe()(200));
