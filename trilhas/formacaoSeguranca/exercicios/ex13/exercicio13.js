// Exercício 13 — Defesa contra Path Traversal
const path = require("node:path");

function resolverArquivoSeguro(baseDir, nomeArquivo) {
  const base = path.resolve(baseDir);
  // TODO: Resolva path.resolve(base, nomeArquivo) e verifique se começa com base + path.sep
  return path.join(base, nomeArquivo);
}

const casos = ["relatorio.pdf", "sub/nota.txt", "../../etc/passwd", "../.env"];
for (const c of casos) {
  const seguro = resolverArquivoSeguro("/srv/uploads", c);
  console.log(`${c} -> ${seguro ? "PERMITIDO" : "BLOQUEADO"}`);
}
