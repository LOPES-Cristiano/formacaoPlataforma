// Exercício 33 — Prevenção contra SSRF (Allowlist de URLs)
function validarUrlExterna(urlStr, dominiosPermitidos) {
  // TODO: Parseie com new URL(urlStr), exija protocol === "https:" e hostname presente em dominiosPermitidos
  return false;
}

const allowlist = ["api.stripe.com", "hooks.slack.com"];
const urls = [
  "https://api.stripe.com/v1/charges",
  "http://169.254.169.254/latest/meta-data/",
  "http://127.0.0.1:8080/admin",
  "https://api.stripe.com.evil.com/steal",
];

for (const u of urls) {
  console.log(`${u} -> ${validarUrlExterna(u, allowlist) ? "SEGURA" : "BLOQUEADA"}`);
}
