function auditarSegurancaDocker(conteudo) {
  const linhas = conteudo.split("\n").map((l) => l.trim());
  const alertas = [];
  if (linhas.some((l) => l.startsWith("FROM ") && l.includes(":latest"))) {
    alertas.push("EVITE_TAG_LATEST");
  }
  if (linhas.some((l) => l.startsWith("ENV ") && (l.includes("PASSWORD") || l.includes("SECRET")))) {
    alertas.push("SEGREDO_NO_DOCKERFILE");
  }
  if (!linhas.some((l) => l.startsWith("USER "))) {
    alertas.push("RODA_COMO_ROOT");
  }
  return alertas;
}

const inseguro = `
FROM node:latest
WORKDIR /app
ENV DB_PASSWORD=12345
COPY . .
CMD ["node", "server.js"]
`;

const seguro = `
FROM node:22-alpine
WORKDIR /app
USER node
COPY . .
CMD ["node", "server.js"]
`;

const a1 = auditarSegurancaDocker(inseguro);
const a2 = auditarSegurancaDocker(seguro);
console.log("Dockerfile Inseguro:", a1.length ? a1.join(", ") : "APROVADO");
console.log("Dockerfile Seguro:", a2.length ? a2.join(", ") : "APROVADO");
