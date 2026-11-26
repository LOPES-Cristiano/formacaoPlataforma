// Exercício 75 — Serialização JSON.stringify / JSON.parse Seguro com Fallback

const configPadrao = { tema: "claro", limite: 10 };
const jsonValido = '{"tema":"escuro","limite":25}';
const jsonCorrompido = "{tema: escuro, limite: }";

const contaUsuario = {
  id: 77,
  nome: "Helena",
  perfil: "EDITOR",
  senhaHash: "$2b$10$segredo",
  tokenSecreto: "tok_999",
};

function parseJsonSeguro(texto, fallback) {
  // TODO 1: Retorne { ok: true, dados } ou { ok: false, dados: fallback }
}

// TODO 2: Teste jsonValido e jsonCorrompido e imprima os resultados


// TODO 3: Gere o JSON público filtrando apenas ["id", "nome", "perfil"] no 2º argumento de JSON.stringify
