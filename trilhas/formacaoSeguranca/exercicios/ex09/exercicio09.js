// Exercício 09 — Defesa contra SSRF
function urlExternaSegura(rawUrl) {
  try {
    const u = new URL(rawUrl);
    // TODO: Permita apenas protocolo "https:" e bloqueie localhost, 127.0.0.1, 169.254.169.254, 10.* e 192.168.*
    return true;
  } catch {
    return false;
  }
}

const urls = [
  "https://api.github.com/users",
  "http://169.254.169.254/latest/meta-data/",
  "https://localhost/admin",
  "http://127.0.0.1:8080",
  "file:///etc/passwd",
];

for (const u of urls) {
  console.log(`${u} -> ${urlExternaSegura(u) ? "PERMITIDO" : "BLOQUEADO"}`);
}
