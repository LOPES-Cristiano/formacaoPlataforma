// Exercício 02 — Pegadinha #1 de AppSec (Caça-Bug): Por Que Blocklist Ingênua Falha vs Allowlist
function sanitizarBlocklistIngenua(input) {
  // DEMONSTRAÇÃO DE BUG CLÁSSICO: apagar "<script>" uma vez permite reconstrução!
  return input.replace("<script>", "");
}

function validarUsernameAllowlist(username) {
  // TODO: Retorne true SOMENTE se username for string e casar com /^[a-zA-Z0-9_]{3,20}$/
  return false;
}

const payloadAninhado = "<scr<script>ipt>alert(1)</script>";
console.log("Bypass na blocklist ingenua:", sanitizarBlocklistIngenua(payloadAninhado));

const entradas = ["ana_dev_99", "<SCR<script>IPT>", "<img onerror=alert(1)>"];
for (const item of entradas) {
  console.log(`${item} -> ${validarUsernameAllowlist(item) ? "VALIDO" : "BLOQUEADO"}`);
}
