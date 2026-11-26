// Exercício 36 — Resposta a Incidentes & Mascaramento de Logs (PII/Secrets)
function sanitizarLog(texto) {
  // TODO: Mascarar Bearer tokens, CPFs (000.000.000-00) e password=...
  return texto;
}

const logBruto =
  "Auth header=Bearer eyJhbGci.secret.token123 cpf=123.456.789-00 query=user=ana&password=MinhaSenha99";

console.log(sanitizarLog(logBruto));
