// Exercício 24 — Rate Limiting Anti-Brute-Force de Login
class ProtecaoBruteForce {
  constructor(maxTentativas = 3) {
    this.maxTentativas = maxTentativas;
    this.falhas = new Map();
  }

  registrarFalha(chave) {
    // TODO: Incremente o contador de falhas para chave
  }

  registrarSucesso(chave) {
    // TODO: Zere/remova o contador de falhas para chave
  }

  estaBloqueado(chave) {
    // TODO: Retorne true se falhas >= maxTentativas
    return false;
  }
}

const guard = new ProtecaoBruteForce(3);
const chave = "198.51.100.7:ana@empresa.com";
guard.registrarFalha(chave);
guard.registrarFalha(chave);
console.log("Apos 2 falhas -> bloqueado=" + guard.estaBloqueado(chave));
guard.registrarFalha(chave);
console.log("Apos 3 falhas -> bloqueado=" + guard.estaBloqueado(chave));
guard.registrarSucesso(chave);
console.log("Apos login valido -> bloqueado=" + guard.estaBloqueado(chave));
