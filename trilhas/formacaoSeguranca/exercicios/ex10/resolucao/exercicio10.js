const crypto = require("node:crypto");

const tokenBase64 = "c2VuaGFTdXBlclNlY3JldGExMjM=";
const decodificado = Buffer.from(tokenBase64, "base64").toString("utf-8");
const hashHex = crypto.createHash("sha256").update(decodificado).digest("hex");

console.log("Base64 decodificado:", decodificado);
console.log(`SHA-256 (${hashHex.length} chars): ${hashHex.slice(0, 16)}...`);
