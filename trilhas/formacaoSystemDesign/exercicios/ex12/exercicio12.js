// Exercício 12 — Design de Feed de Notícias (Fan-out Híbrido)

function escolherEstrategiaFanout(autor, limiarCelebridade = 100_000) {
  // TODO: retorne FANOUT_ON_READ (1 escrita) para celebridades e FANOUT_ON_WRITE para contas comuns
  return { modo: "FANOUT_ON_WRITE", escritasImediatas: 0 };
}

const autores = [
  { handle: "@ana", seguidores: 450 },
  { handle: "@dev_lucas", seguidores: 8_500 },
  { handle: "@estrela_pop", seguidores: 5_000_000 },
];

for (const autor of autores) {
  const res = escolherEstrategiaFanout(autor);
  console.log(`${autor.handle} (${autor.seguidores} seg) -> ${res.modo} | escritas=${res.escritasImediatas}`);
}
