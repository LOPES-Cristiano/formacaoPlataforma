// Exercício 05 — Pegadinha #2 de AppSec (Caça-Bug): Vazamento de Stack Trace e Enumeração de Usuários no Login
function responderFalhaLogin(emailExiste) {
  // BUG ATUAL: permite descobrir quais e-mails estão cadastrados no banco!
  // TODO: Retorne sempre { status: 401, mensagemPublica: "Credenciais invalidas" }
  return {
    status: 401,
    mensagemPublica: emailExiste ? "Senha incorreta" : "E-mail nao cadastrado",
  };
}

function tratarErroInesperado(erro) {
  // BUG ATUAL: vaza detalhes internos do banco e stack trace para o cliente HTTP!
  // TODO: Retorne mensagem genérica em respostaCliente ({ status: 500, mensagemPublica: "Erro interno do servidor" })
  // e mantenha os detalhes técnicos apenas em logInterno (erro.stack || erro.message)
  return {
    respostaCliente: { status: 500, mensagemPublica: erro.stack },
    logInterno: erro.stack,
  };
}

const r1 = responderFalhaLogin(false);
const r2 = responderFalhaLogin(true);
console.log(`Login email inexistente -> ${r1.status} ${r1.mensagemPublica}`);
console.log(`Login senha errada -> ${r2.status} ${r2.mensagemPublica}`);

const erroBanco = new Error("PostgresError: relation 'usuarios_v2' does not exist at /srv/api/db.js:42");
const tratado = tratarErroInesperado(erroBanco);
const vazouNoCliente = tratado.respostaCliente.mensagemPublica.includes("PostgresError");
const salvouNoLog = Boolean(tratado.logInterno && tratado.logInterno.includes("PostgresError"));

console.log(
  `Cliente recebe: ${tratado.respostaCliente.status} ${tratado.respostaCliente.mensagemPublica} | Stack restrito ao log interno: ${!vazouNoCliente && salvouNoLog}`
);
