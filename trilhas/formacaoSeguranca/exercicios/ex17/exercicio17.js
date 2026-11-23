// Exercício 17 — Auditor de Headers de Segurança HTTP
const obrigatorios = [
  "Strict-Transport-Security",
  "Content-Security-Policy",
  "X-Content-Type-Options",
];

function auditarHeaders(headers) {
  // TODO: Retorne a lista de headers obrigatórios que estão faltando em `headers`
  return [];
}

const apiSegura = {
  "Strict-Transport-Security": "max-age=31536000",
  "Content-Security-Policy": "default-src 'self'",
  "X-Content-Type-Options": "nosniff",
};

const apiVulneravel = {
  "X-Content-Type-Options": "nosniff",
};

const f1 = auditarHeaders(apiSegura);
const f2 = auditarHeaders(apiVulneravel);
console.log("API Segura:", f1.length === 0 ? "OK" : "FALTANDO -> " + f1.join(", "));
console.log("API Vulneravel:", f2.length === 0 ? "OK" : "FALTANDO -> " + f2.join(", "));
