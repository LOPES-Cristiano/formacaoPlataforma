// Exercício 57 — Laços + Classes: Simulando Rodadas e Eventos de Domínio

class Competidor {
  #energia = 100;
  #pontos = 0;

  constructor(nome) {
    this.nome = nome;
  }

  // TODO 1: Crie os getters energia e pontos e o método executarRodada(custoEnergia, pontosDesafio)
}

const rodadas = [
  { custo: 40, pontos: 25 },
  { custo: 45, pontos: 30 },
  { custo: 30, pontos: 20 },
  { custo: 40, pontos: 35 },
];

// TODO 2: Instancie Competidor("Ana"), simule as 4 rodadas com laço e imprima o placar final
