function validarHostSeguro(host) {
  return typeof host === "string" && /^[a-zA-Z0-9.-]+$/.test(host);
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
