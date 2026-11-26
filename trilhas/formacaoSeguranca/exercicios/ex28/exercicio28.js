// Exercício 28 — Proteção CSRF com Token em Tempo Constante
const crypto = require("node:crypto");

function gerarCsrfToken() {
  // TODO: Gere 16 bytes aleatórios em formato hexadecimal
  return "";
}

function validarCsrfToken(tokenSessao, tokenRecebido) {
  // TODO: Valide que ambos são strings de mesmo tamanho e compare com crypto.timingSafeEqual
  return false;
}

const token = gerarCsrfToken();
console.log("Token valido (32 hex):", /^[a-f0-9]{32}$/.test(token));
console.log("Validacao correta:", validarCsrfToken(token, token));
console.log("Token forjado:", validarCsrfToken(token, "0".repeat(32)));
console.log("Token ausente:", validarCsrfToken(token, undefined));
