// Exercício 83 — Estrutura Avançada: Implementando um Cache LRU com Map

class CacheLRU {
  #dados = new Map();

  constructor(capacidade) {
    this.capacidade = capacidade;
  }

  // TODO 1: Implemente get(chave), set(chave, valor), has(chave) e chaves()
}

// Cenário de validação (capacidade máxima = 3):
// 1. Insira ("p1", "Notebook"), ("p2", "Monitor"), ("p3", "Teclado")
// 2. Consulte get("p1") -> promove "p1" ao fim (agora "p2" vira o menos recente!)
// 3. Insira ("p4", "Mouse") -> deve expulsar "p2"!
// TODO 2: Execute o cenário acima e imprima as 3 linhas do resultado esperado
