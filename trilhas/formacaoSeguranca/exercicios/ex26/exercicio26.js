// Exercício 26 — Projeto Final DevSecOps: Scanner de Segurança de Dockerfile
function auditarSegurancaDocker(conteudo) {
  const linhas = conteudo.split("\n").map((l) => l.trim());
  const alertas = [];
  // TODO:
  // 1) Se alguma linha FROM terminar com :latest -> push("EVITE_TAG_LATEST")
  // 2) Se alguma linha ENV contiver PASSWORD ou SECRET -> push("SEGREDO_NO_DOCKERFILE")
  // 3) Se nenhuma linha começar com "USER " -> push("RODA_COMO_ROOT")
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
