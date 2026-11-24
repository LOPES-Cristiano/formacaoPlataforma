// Exercício 28 — Content-Security-Policy (CSP) Headers
function gerarCspHeader(diretivas) {
  // TODO: Converta o objeto de diretivas em uma string CSP separada por "; "
  return "";
}

function auditarCsp(header) {
  const alertas = [];
  // TODO: Verifique 'unsafe-inline', 'unsafe-eval' e ausência de default-src
  return alertas;
}

const cspSeguro = gerarCspHeader({
  "default-src": ["'self'"],
  "script-src": ["'self'", "https://cdn.empresa.com"],
  "object-src": ["'none'"],
});

const a1 = auditarCsp(cspSeguro);
const a2 = auditarCsp("default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'");

console.log("CSP Gerado:", cspSeguro);
console.log("Auditoria CSP Seguro:", a1.length ? a1.join(", ") : "APROVADO");
console.log("Auditoria CSP Fraco:", a2.length ? a2.join(", ") : "APROVADO");
