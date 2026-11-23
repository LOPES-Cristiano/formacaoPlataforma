// Exercício 11 — Senhas com scrypt + timingSafeEqual
const crypto = require("node:crypto");

function derivarHash(senha, salt) {
  // TODO: Retorne crypto.scryptSync(senha, salt, 32)
  return Buffer.alloc(32);
}

function verificarSenha(senha, salt, hashSalvo) {
  // TODO: Derive o hash da senha informada e compare com crypto.timingSafeEqual
  return false;
}

const salt = "salt-unico-do-usuario-42";
const hashSalvo = derivarHash("MinhaSenha@2026", salt);

console.log("Senha correta:", verificarSenha("MinhaSenha@2026", salt, hashSalvo) ? "VALIDA" : "INVALIDA");
console.log("Senha errada:", verificarSenha("SenhaErrada", salt, hashSalvo) ? "VALIDA" : "INVALIDA");
