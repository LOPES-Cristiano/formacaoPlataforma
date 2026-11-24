// Exercício 19 — Validação Estrita de Secrets e Variáveis de Ambiente
function validarAmbiente(env) {
  const erros = [];
  // TODO: Valide DATABASE_URL (começa com "postgres://") e JWT_SECRET (mínimo 16 caracteres)
  return { ok: erros.length === 0, erros };
}

const r1 = validarAmbiente({ DATABASE_URL: "mysql://localhost", JWT_SECRET: "12345" });
const r2 = validarAmbiente({ DATABASE_URL: "postgres://db:5432/app", JWT_SECRET: "segredo-super-forte-2026" });

console.log(`Env invalido: ok=${r1.ok} | erros=${r1.erros.join(", ") || "nenhum"}`);
console.log(`Env valido: ok=${r2.ok} | erros=${r2.erros.join(", ") || "nenhum"}`);
