// Exercício 55 — try/catch e Custom Errors

class ValidacaoError extends Error {
  constructor(campo, mensagem) {
    super(mensagem);
    // TODO: Defina this.name e this.campo
  }
}

function cadastrarUsuario({ nome, idade }) {
  // TODO: Valide nome (não vazio) e idade (>= 18), lançando ValidacaoError quando inválido.
  return { nome, idade };
}

// TODO: Teste um cadastro válido e um inválido usando try/catch e instanceof ValidacaoError.
console.log('Pronto para testar validações.');
