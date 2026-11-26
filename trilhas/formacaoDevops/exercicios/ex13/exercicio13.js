// Exercício 13 — Validador de Multi-Stage Build
function ehMultiStage(dockerfile) {
  // TODO: Verifique se há >= 2 instruções FROM e pelo menos um COPY --from=
  return false;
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
