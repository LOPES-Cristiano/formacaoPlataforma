const crypto = require("node:crypto");

const b64url = (obj) => Buffer.from(JSON.stringify(obj)).toString("base64url");
const assinar = (h, p, seg) => crypto.createHmac("sha256", seg).update(`${h}.${p}`).digest("base64url");

function validarJwt(token, segredo, agora) {
  const partes = String(token).split(".");
  if (partes.length !== 3) return false;
  const [h, p, s] = partes;
  try {
    const header = JSON.parse(Buffer.from(h, "base64url").toString("utf-8"));
    const payload = JSON.parse(Buffer.from(p, "base64url").toString("utf-8"));
    if (header.alg !== "HS256") return false;
    const esperada = assinar(h, p, segredo);
    if (s !== esperada) return false;
    if (typeof payload.exp !== "number" || payload.exp <= agora) return false;
    return true;
  } catch {
    return false;
  }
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
