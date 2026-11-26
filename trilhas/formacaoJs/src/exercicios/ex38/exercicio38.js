// Exercício 38 — Pegadinha #6 (Caça-Bug) — O Contexto this em Objetos
// 🐛 BUG: Métodos declarados com Arrow Function (=>) não têm 'this' próprio ligado ao objeto!
// TODO: Converta adicionarSaldo e gerarExtrato para métodos concisos tradicionais.

const carteiraDigital = {
  titular: "Helena",
  saldoCentavos: 15000, // R$ 150.00
  adicionarSaldo: (valorCentavos) => {
    this.saldoCentavos += valorCentavos;
  },
  gerarExtrato: () => {
    return `Titular: ${this.titular} | Saldo: R$ ${(this.saldoCentavos / 100).toFixed(2)}`;
  }
};

carteiraDigital.adicionarSaldo(5000);
console.log(carteiraDigital.gerarExtrato());
