// Exercício 31 — Hashing Seguro de Senhas (Salt + Scrypt)
const crypto = require("node:crypto");

function hashSenha(senha) {
  // TODO: Gere salt aleatório (16 bytes hex), derive com scryptSync(senha, salt, 32) e retorne "${salt}:${hash}"
  return "";
}

function verificarSenha(senha, armazenado) {
  // TODO: Extraia salt e hashOriginal, recalcule com scryptSync e compare com timingSafeEqual
  return false;
}

const h1 = hashSenha("S3nhaForte!2026");
const h2 = hashSenha("S3nhaForte!2026");

console.log("Salts unicos:", h1 !== h2 && h1.includes(":"));
console.log("Senha correta:", verificarSenha("S3nhaForte!2026", h1));
console.log("Senha incorreta:", verificarSenha("errada", h1));
