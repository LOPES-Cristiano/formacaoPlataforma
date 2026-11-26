// Exercício 32 — Desafio de Condicionais — Validador de Frete, Cupom e Elegibilidade
const pedido = {
  subtotalCentavos: 18000, // R$ 180.00
  cupom: "BEMVINDO10",
  tentativasCupom: 0,
  cliente: {
    assinantePrime: false,
    endereco: {
      regiao: "NORDESTE"
    }
  }
};

// TODO: 1. Extraia regiao, ehPrime e tentativas usando ?. e ?? com segurança
// TODO: 2. Calcule o frete pela tabela regional (switch) e verifique a regra de frete grátis
// TODO: 3. Valide a elegibilidade do cupom BEMVINDO10 (10% sobre o subtotal)
// TODO: 4. Calcule o total final em centavos e exiba as 4 linhas conforme o README
