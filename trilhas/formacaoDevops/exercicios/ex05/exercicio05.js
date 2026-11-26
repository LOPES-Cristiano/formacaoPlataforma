// Exercício 05 — Pegadinha de Ambientes (Caça-Bug): Isolando development, staging e production
function obterPerfilAmbiente(nodeEnv) {
  // BUG ATUAL: staging cai em "live" e undefined permite resetar o banco!
  // TODO: Corrija para que gateway seja "live" APENAS em "production",
  // e permitirResetBanco seja true APENAS em "development".
  const gateway = nodeEnv !== "development" ? "live" : "sandbox";
  const permitirResetBanco = nodeEnv !== "production";

  return { gateway, permitirResetBanco };
}

for (const env of ["development", "staging", "production", undefined]) {
  const perfil = obterPerfilAmbiente(env);
  console.log(`${String(env)} -> gateway=${perfil.gateway} | resetBanco=${perfil.permitirResetBanco}`);
}
