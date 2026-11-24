// Exercício 59 — Cache LRU Simples

class LRUCache {
  constructor(capacidade = 3) {
    this.capacidade = capacidade;
    this.cache = new Map();
  }

  get(chave) {
    // TODO: Se não existir, retorne null.
    // Se existir, delete e re-insira no Map para marcar como mais recente.
    return null;
  }

  set(chave, valor) {
    // TODO: Atualize/insira no Map e remova o item mais antigo se cache.size > capacidade.
  }

  chaves() {
    return [...this.cache.keys()];
  }
}

const lru = new LRUCache(3);
lru.set('a', 1);
lru.set('b', 2);
lru.set('c', 3);
console.log("get('a'):", lru.get('a'));
lru.set('d', 4);
console.log('Chaves:', lru.chaves());
console.log("get('b'):", lru.get('b'));
