// Exercício 10 — Base64 vs SHA-256
const crypto = require("node:crypto");

const tokenBase64 = "c2VuaGFTdXBlclNlY3JldGExMjM=";

// TODO: Decodifique tokenBase64 para UTF-8
const decodificado = "";

// TODO: Calcule o hash SHA-256 (hex) de `decodificado`
const hashHex = "";

console.log("Base64 decodificado:", decodificado);
console.log(`SHA-256 (${hashHex.length} chars): ${hashHex.slice(0, 16)}...`);
