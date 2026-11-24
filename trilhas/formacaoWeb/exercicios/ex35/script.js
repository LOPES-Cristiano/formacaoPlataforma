// Exercício 35 — Dashboard de Finanças Pessoais

const STORAGE_KEY = 'formacao-financas';
const formatadorBRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

let transacoes = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

// TODO: Implemente atualizarResumo(), renderizarTransacoes(), adicionarTransacao() e excluirTransacao(id).
// TODO: Conecte o formulário #form-transacao e o filtro #filtro-tipo.
