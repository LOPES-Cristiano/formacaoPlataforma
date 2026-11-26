// Exercício 22 — Gerador de Multi-Stage Dockerfile
function gerarMultiStageDockerfile({ nodeVersion, port, entry }) {
  // TODO: Retorne o conteúdo completo de um Dockerfile multi-stage com:
  // Stage 1 (AS builder): FROM node:${nodeVersion}-alpine AS builder, WORKDIR /app, COPY package*.json ./, RUN npm ci, COPY . ., RUN npm run build
  // Stage 2 (runtime): FROM node:${nodeVersion}-alpine, WORKDIR /app, COPY --from=builder /app/dist ./dist, USER node, EXPOSE ${port}, CMD ["node", "${entry}"]
  return "";
}

const dockerfile = gerarMultiStageDockerfile({
  nodeVersion: "22",
  port: 3000,
  entry: "dist/server.js",
});

const linhas = dockerfile.split("\n");
const stages = linhas.filter((l) => l.startsWith("FROM ")).length;
console.log("Stages encontrados:", stages);
console.log("Usa usuario nao-root:", linhas.includes("USER node"));
console.log("Expoe porta 3000:", linhas.includes("EXPOSE 3000"));
