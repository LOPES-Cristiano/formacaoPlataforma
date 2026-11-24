// Exercício 29 — Auditoria de Dependências & Supply Chain (SCA)
function auditarDependencias(pacotes, cves) {
  // TODO: Conte CVEs HIGH/CRITICAL, liste pacotes com versao "*" ou "latest" e defina aprovado
  return { aprovado: false, bloqueantes: 0, versoesAbertas: [] };
}

const pacotes = [
  { nome: "express", versao: "4.21.0" },
  { nome: "left-pad-x", versao: "latest" },
  { nome: "zod", versao: "3.23.8" },
];

const cves = [
  { pacote: "lodash", severidade: "HIGH" },
  { pacote: "minimist", severidade: "MODERATE" },
  { pacote: "openssl-bind", severidade: "CRITICAL" },
];

const res = auditarDependencias(pacotes, cves);
console.log("Build bloqueado:", !res.aprovado);
console.log("CVEs bloqueantes (HIGH/CRITICAL):", res.bloqueantes);
console.log("Versoes abertas:", res.versoesAbertas.join(", ") || "nenhuma");
