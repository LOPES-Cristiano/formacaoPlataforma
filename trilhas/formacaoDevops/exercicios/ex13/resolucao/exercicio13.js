function ehMultiStage(dockerfile) {
  const linhas = dockerfile.split("\n").map((l) => l.trim());
  const qtdFrom = linhas.filter((l) => l.startsWith("FROM ")).length;
  const temCopyFrom = linhas.some((l) => l.includes("COPY --from="));
  return qtdFrom >= 2 && temCopyFrom;
}

const simples = `
FROM node:22
WORKDIR /app
COPY . .
RUN npm run build
CMD ["node", "dist/app.js"]
`;

const producao = `
FROM node:22-alpine AS builder
WORKDIR /app
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
CMD ["node", "dist/app.js"]
`;

console.log("Build simples:", ehMultiStage(simples) ? "MULTI-STAGE" : "SINGLE-STAGE");
console.log("Build producao:", ehMultiStage(producao) ? "MULTI-STAGE" : "SINGLE-STAGE");
