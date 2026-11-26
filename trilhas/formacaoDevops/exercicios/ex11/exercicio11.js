// Exercício 11 — Anatomia de um Dockerfile
const obrigatorias = ["FROM", "WORKDIR", "COPY", "CMD"];

function auditarDockerfile(conteudo) {
  // TODO: Retorne a lista de instruções obrigatórias que NÃO aparecem no Dockerfile
  return [];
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
