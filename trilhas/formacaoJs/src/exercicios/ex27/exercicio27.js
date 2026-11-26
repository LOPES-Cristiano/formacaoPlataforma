// Exercício 27 — Pegadinha #5 (Caça-Bug) — Curto-Circuito e o || Sobrescrevendo 0 ou ""
const preferenciasUsuario = {
  volumeAudio: 0, // Usuário deixou no mudo intencionalmente!
  bioPerfil: "", // Usuário quis deixar a bio em branco!
  tema: undefined // Ainda não escolheu tema -> deve assumir "escuro"
};

// 🐛 BUG: O operador || trata 0 e "" como Falsy e sobrescreve as escolhas do usuário!
// TODO: Corrija as 3 linhas abaixo para preservar 0 e "", aplicando padrão apenas para null/undefined.
const volumeAplicado = preferenciasUsuario.volumeAudio || 75;
const bioExibida = preferenciasUsuario.bioPerfil || "Sem biografia";
const temaAplicado = preferenciasUsuario.tema || "escuro";

console.log(`Volume aplicado: ${volumeAplicado}`);
console.log(`Bio exibida: "${bioExibida}"`);
console.log(`Tema aplicado: ${temaAplicado}`);
