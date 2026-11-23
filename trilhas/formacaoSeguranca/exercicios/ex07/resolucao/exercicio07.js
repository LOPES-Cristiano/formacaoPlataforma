const path = require("node:path");

function resolverArquivoSeguro(baseDir, nomeArquivo) {
  const base = path.resolve(baseDir);
  const destino = path.resolve(base, nomeArquivo);
  if (!destino.startsWith(base + path.sep)) {
    return null;
  }
  return destino;
}

const casos = ["relatorio.pdf", "sub/nota.txt", "../../etc/passwd", "../.env"];
for (const c of casos) {
  const seguro = resolverArquivoSeguro("/srv/uploads", c);
  console.log(`${c} -> ${seguro ? "PERMITIDO" : "BLOQUEADO"}`);
}
