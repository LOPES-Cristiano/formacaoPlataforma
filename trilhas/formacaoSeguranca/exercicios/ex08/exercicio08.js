// Exercício 08 — Defesa contra Command Injection
function validarHostSeguro(host) {
  // TODO: Permita apenas hostnames/IPs compostos por [a-zA-Z0-9.-]
  return true;
}

const entradas = [
  "google.com",
  "8.8.8.8",
  "google.com; cat /etc/passwd",
  "$(whoami).evil.com",
  "1.1.1.1 | rm -rf /",
];

for (const e of entradas) {
  console.log(`${e} -> ${validarHostSeguro(e) ? "PERMITIDO" : "BLOQUEADO"}`);
}
