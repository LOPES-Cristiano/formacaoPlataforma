// Exercício 23 — Graceful Shutdown (SIGTERM)
async function executarGracefulShutdown(passos, eventos) {
  // TODO: Execute fecharServidor, drenarRequisicoes e fecharBanco em ordem com await
  // Registre "SHUTDOWN_LIMPO" e retorne 0 em sucesso, ou "ERRO_NO_SHUTDOWN" e retorne 1 em caso de erro
  return 1;
}

const eventos = [];
const passos = {
  fecharServidor: async () => eventos.push("servidor_fechado"),
  drenarRequisicoes: async () => eventos.push("requisicoes_drenadas"),
  fecharBanco: async () => eventos.push("banco_fechado"),
};

executarGracefulShutdown(passos, eventos).then((code) => {
  console.log("Exit code:", code);
  console.log("Eventos:", eventos.join(" -> "));
});
