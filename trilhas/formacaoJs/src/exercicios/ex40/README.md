# Exercício 40 — Pilar 1 (Abstração) — Modelando uma `ContaBancaria` Coesa

## 🎯 Objetivo
Aplicar o 1º Pilar da POO (Abstração) modelando uma `ContaBancaria` centrada em comportamentos de domínio significativos (`depositar`, `sacar`, `transferirPara`).

## 📖 Conceito (Aprenda antes de codar)
Bem-vindo aos **4 Pilares da Programação Orientada a Objetos**! O **1º Pilar — Abstração** consiste em olhar para um problema complexo do mundo real, filtrar detalhes irrelevantes para o contexto atual e modelar uma entidade **coesa** que expõe **verbos claros do domínio de negócio**, escondendo a mecânica repetitiva lá dentro.

Um sintoma clássico de falta de abstração (*Modelo Anêmico*) é ver o código principal fazendo contas soltas por fora do objeto: `if (contaA.saldo >= 200) { contaA.saldo -= 200; contaB.saldo += 200; }`. Se essa regra se espalha em 30 telas e amanhã surge uma validação de valor positivo, você terá de caçar 30 arquivos!

Seguindo o princípio ***Tell, Don't Ask*** (*"Ordene ao objeto o que fazer, não fique pedindo os dados dele para decidir por fora"*), abstraímos operações atômicas como `contaOrigem.transferirPara(contaDestino, valor)`, que reutiliza `this.sacar(valor)` e garante que o dinheiro jamais suma no meio do caminho!

```javascript
// Cenário análogo: abstraindo reserva de assentos em uma SalaCinema
class SalaCinema {
  constructor(nome, lugaresLivres) {
    this.nome = nome;
    this.lugaresLivres = lugaresLivres;
  }
  reservar(qtd) {
    if (qtd <= 0 || qtd > this.lugaresLivres) return false;
    this.lugaresLivres -= qtd;
    return true;
  }
}
```

## 📝 O que fazer
1. Crie `class ContaBancaria` com `constructor(titular, saldoInicialCentavos = 0)` inicializando `this.titular` e `this.saldoCentavos = saldoInicialCentavos`.
2. Implemente `depositar(valorCentavos)` (soma e retorna `true` se `valorCentavos > 0`, senão `false`), `sacar(valorCentavos)` (subtrai e retorna `true` somente se `valorCentavos > 0 && this.saldoCentavos >= valorCentavos`, senão `false`) e `transferirPara(contaDestino, valorCentavos)` (tenta `this.sacar(valorCentavos)`: se aprovar, chama `contaDestino.depositar(valorCentavos)` e retorna `true`; senão `false`).
3. Adicione `gerarResumo()` retornando `` `Conta de ${this.titular}: R$ ${(this.saldoCentavos / 100).toFixed(2)}` ``. Instancie `contaLucas` (`50000` centavos) e `contaMarina` (`10000` centavos), execute uma transferência válida de `20000` e uma inválida de `60000`, imprimindo os resultados e os resumos finais.

## 💡 Dica
Note a beleza da reutilização interna em `transferirPara`: ao chamar `if (!this.sacar(valorCentavos)) return false;`, toda regra de saldo insuficiente ou valor negativo já fica centralizada em um único método!

## ✅ Resultado esperado
```text
Transferência de R$ 200.00 aprovada? true
Transferência de R$ 600.00 aprovada? false
Conta de Lucas: R$ 300.00
Conta de Marina: R$ 300.00
```
