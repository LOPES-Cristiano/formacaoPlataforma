// Exercício 60 — Pegadinha #8 (Caça-Bug): slice (Imutável) vs splice (Mutável)
// BUG: O código abaixo usa splice por engano e destrói o array ranking original!

const ranking = ["Notebook", "Monitor", "Teclado", "Mouse", "Headset"];

// BUG 1: splice arrancou os 3 primeiros itens do ranking original!
const top3 = ranking.splice(0, 3);

// BUG 2: além de ranking já estar mutilado, confundiu fimExclusivo com quantidade!
const intermediarios = ranking.splice(1, 3);

// BUG 3: editou diretamente o array original em vez de uma cópia
const catalogoEditado = ranking;
catalogoEditado.splice(2, 1, "Teclado Mecanico");

console.log(`Top 3: ${top3.join(", ")}`);
console.log(`Intermediarios: ${intermediarios.join(", ")}`);
console.log(`Catalogo editado: ${catalogoEditado.join(", ")}`);
console.log(`Original intacto (${ranking.length}): ${ranking.join(", ")}`);
