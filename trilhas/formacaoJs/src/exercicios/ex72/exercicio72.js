// Exercício 72 — Desafio de Estruturas de Dados: Motor de Busca, Ranking e Relatório

const cursos = [
  {
    titulo: "APIs Escalaveis com Node",
    categoria: "Backend",
    nota: 4.9,
    preco: 200,
    tags: ["node", "api", "rest"],
    alunos: ["ana@dev.br", "bruno@dev.br", "caio@dev.br"],
  },
  {
    titulo: "Arquitetura CSS Moderna",
    categoria: "Frontend",
    nota: 4.8,
    preco: 150,
    tags: ["css", "ui"],
    alunos: ["ana@dev.br", "elena@dev.br"],
  },
  {
    titulo: "Testes Automatizados em Node",
    categoria: "Backend",
    nota: 4.7,
    preco: 180,
    tags: ["node", "testes"],
    alunos: ["bruno@dev.br", "davi@dev.br"],
  },
  {
    titulo: "Introducao a Scripts Node",
    categoria: "Backend",
    nota: 4.4,
    preco: 90,
    tags: ["node", "iniciante"],
    alunos: ["fabi@dev.br"],
  },
];

// TODO 1: Filtre cursos com tag "node" e nota >= 4.7, ordene por nota decrescente e imprima


// TODO 2: Calcule matrículas totais vs alunos únicos (Set) e imprima


// TODO 3: Consolide a receita bruta (preco * alunos.length) por categoria em um Map e imprima
