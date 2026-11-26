// Exercício 80 — async / await Limpo com Tratamento de Falhas (try/catch)

function validarToken(token) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (token === "tok_admin") resolve({ usuario: "Renato", perfil: "ADMIN" });
      else if (token === "tok_visitante") resolve({ usuario: "Bia", perfil: "LEITOR" });
      else reject(new Error("Token expirado ou invalido"));
    }, 10);
  });
}

function buscarRelatorio(perfil) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (perfil === "ADMIN") resolve("Balanco Financeiro Anual");
      else reject(new Error("Permissao insuficiente para este perfil"));
    }, 10);
  });
}

async function acessarRelatorio(token) {
  // TODO 1: Use try/catch com await em validarToken e buscarRelatorio
}

async function executar() {
  // TODO 2: Chame sequencialmente acessarRelatorio para "tok_admin", "tok_visitante" e "tok_invalido"
}

executar();
