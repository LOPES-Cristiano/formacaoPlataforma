const obrigatorias = ["FROM", "WORKDIR", "COPY", "CMD"];

function auditarDockerfile(conteudo) {
  const linhas = conteudo.split("\n").map((l) => l.trim());
  return obrigatorias.filter((inst) => !linhas.some((l) => l.startsWith(inst + " ")));
}

const dockerA = `
FROM node:22-alpine
WORKDIR /app
COPY . .
CMD ["node", "server.js"]
`;

const dockerB = `
FROM node:22-alpine
COPY . .
`;

const faltA = auditarDockerfile(dockerA);
const faltB = auditarDockerfile(dockerB);
console.log("Dockerfile A:", faltA.length === 0 ? "VALIDO" : "FALTANDO -> " + faltA.join(", "));
console.log("Dockerfile B:", faltB.length === 0 ? "VALIDO" : "FALTANDO -> " + faltB.join(", "));
