function cacheOtimizado(dockerfile) {
  const linhas = dockerfile.split("\n").map((l) => l.trim());
  const idxPkg = linhas.findIndex((l) => l.startsWith("COPY package"));
  const idxNpm = linhas.findIndex((l) => l.startsWith("RUN npm ci"));
  const idxAll = linhas.findIndex((l) => l === "COPY . .");
  return idxPkg !== -1 && idxNpm !== -1 && idxAll !== -1 && idxPkg < idxNpm && idxNpm < idxAll;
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
