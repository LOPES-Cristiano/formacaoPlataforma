// Exercício 61 — Atualização Imutável com Spread e structuredClone

const portasPadrao = [80, 443];
const configBase = {
  ambiente: "producao",
  porta: 8080,
  limites: { conexoes: 100, timeoutMs: 2000 },
};

// TODO 1: Crie portasDev usando spread adicionando 3000 e 8080


// TODO 2: Crie configHomolog usando spread alterando ambiente para "homologacao" e porta para 3000


// TODO 3: Crie configStress com structuredClone(configBase) e altere ambiente="stress" e limites.conexoes=5000


// TODO 4: Imprima as 4 linhas de verificação conforme o resultado esperado
