// Exercício 14 — Pegadinha #1 (Caça-Bug) — Auto-Boxing vs new Boolean(false)
// 🐛 BUG: O desenvolvedor usou o operador 'new', criando Objetos Wrapper no heap em vez de primitivos!
// TODO: Corrija as duas declarações abaixo removendo o 'new' para obter valores primitivos.

const modoManutencao = new Boolean(false);
const tentativasLogin = new Number(0);

console.log("typeof modoManutencao:", typeof modoManutencao);

if (modoManutencao) {
  console.log("Sistema bloqueado para manutenção!");
} else {
  console.log("Sistema liberado para usuários!");
}

console.log("Tentativas === 0?", tentativasLogin === 0);
