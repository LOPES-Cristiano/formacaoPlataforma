const crypto = require("node:crypto");

function derivarHash(senha, salt) {
  return crypto.scryptSync(senha, salt, 32);
}

function verificarSenha(senha, salt, hashSalvo) {
  const atual = derivarHash(senha, salt);
  if (atual.length !== hashSalvo.length) return false;
  return crypto.timingSafeEqual(atual, hashSalvo);
}

const salt = "salt-unico-do-usuario-42";
const hashSalvo = derivarHash("MinhaSenha@2026", salt);

console.log("Senha correta:", verificarSenha("MinhaSenha@2026", salt, hashSalvo) ? "VALIDA" : "INVALIDA");
console.log("Senha errada:", verificarSenha("SenhaErrada", salt, hashSalvo) ? "VALIDA" : "INVALIDA");
