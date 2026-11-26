// Exercício 19 — Validação Segura de JWT (HS256)
const crypto = require("node:crypto");

const b64url = (obj) => Buffer.from(JSON.stringify(obj)).toString("base64url");
const assinar = (h, p, seg) => crypto.createHmac("sha256", seg).update(`${h}.${p}`).digest("base64url");

function validarJwt(token, segredo, agora) {
  const partes = String(token).split(".");
  if (partes.length !== 3) return false;
  const [h, p, s] = partes;

  // TODO: Decodifique header e payload (base64url -> JSON),
  // exija header.alg === "HS256", valide a assinatura e verifique payload.exp > agora
  return false;
}

const segredo = "jwt-secret-2026";
const agora = 1700000000;

const hOk = b64url({ alg: "HS256", typ: "JWT" });
const pOk = b64url({ sub: "user-1", exp: agora + 3600 });
const tokenValido = `${hOk}.${pOk}.${assinar(hOk, pOk, segredo)}`;

const tokenNone = `${b64url({ alg: "none", typ: "JWT" })}.${pOk}.`;
const pExp = b64url({ sub: "user-1", exp: agora - 10 });
const tokenExpirado = `${hOk}.${pExp}.${assinar(hOk, pExp, segredo)}`;

console.log("Token valido:", validarJwt(tokenValido, segredo, agora) ? "ACEITO" : "REJEITADO");
console.log("Token alg=none:", validarJwt(tokenNone, segredo, agora) ? "ACEITO" : "REJEITADO");
console.log("Token expirado:", validarJwt(tokenExpirado, segredo, agora) ? "ACEITO" : "REJEITADO");
