// Exercício 69 — Agrupamento Moderno com Object.groupBy / Map.groupBy

const chamados = [
  { id: 1, titulo: "Erro no login", prioridade: "ALTA", horas: 1 },
  { id: 2, titulo: "Ajuste visual", prioridade: "BAIXA", horas: 6 },
  { id: 3, titulo: "Queda na API", prioridade: "ALTA", horas: 2 },
  { id: 4, titulo: "Duvida fiscal", prioridade: "MEDIA", horas: 4 },
];

const faixaRapida = { rotulo: "SLA Rapido (<= 2h)" };
const faixaPadrao = { rotulo: "SLA Padrao (> 2h)" };

// TODO 1: Agrupe por prioridade com Object.groupBy e imprima as contagens (incluindo CRITICA)


// TODO 2: Agrupe com Map.groupBy usando faixaRapida / faixaPadrao como chaves e liste os títulos
