// Exercício 31 — Paginação no Client

const itens = Array.from({ length: 32 }, (_, i) => `Registro #${i + 1}`);
const ITENS_POR_PAGINA = 6;
let paginaAtual = 1;

// TODO: Implemente renderizar() usando slice(inicio, fim) e atualize os botões de navegação.
