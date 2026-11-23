// Exercício 06 — Cache de Camadas no Dockerfile
function cacheOtimizado(dockerfile) {
  const linhas = dockerfile.split("\n").map((l) => l.trim());
  // TODO: Verifique se COPY package* vem antes de RUN npm ci, e RUN npm ci antes de COPY . .
  return false;
}

const lento = `
FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm ci
CMD ["node", "index.js"]
`;

const rapido = `
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "index.js"]
`;

console.log("Dockerfile lento:", cacheOtimizado(lento) ? "OTIMIZADO" : "NAO OTIMIZADO");
console.log("Dockerfile rapido:", cacheOtimizado(rapido) ? "OTIMIZADO" : "NAO OTIMIZADO");
