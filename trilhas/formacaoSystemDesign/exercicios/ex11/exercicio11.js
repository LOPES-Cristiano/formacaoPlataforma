// Exercício 11 — Encurtador de URL (Codificador Base62)

const ALFABETO = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function encodeBase62(numero) {
  // TODO: converta o inteiro não-negativo para Base62
  return "";
}

const ids = [125, 1_000_000, 3_521_614_606_207];
for (const id of ids) {
  console.log(`ID ${id} -> ${encodeBase62(id)}`);
}
