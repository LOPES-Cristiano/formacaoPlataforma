# Exercício 41 — Pilar 2 (Encapsulamento I) — Campos Privados Reais com `#saldo`

## 🎯 Objetivo
Aplicar o 2º Pilar da POO (Encapsulamento) blindando o estado interno da classe com campos privados nativos (`#`) do ES2022.

## 📖 Conceito (Aprenda antes de codar)
No exercício anterior, abstraímos ótimos métodos em `ContaBancaria`, mas havia uma brecha aberta: como `this.saldoCentavos` era uma propriedade pública, qualquer código malicioso ou distraído ainda podia fazer `contaLucas.saldoCentavos = 99999999` diretamente! O **2º Pilar — Encapsulamento** protege o estado interno para que ele **só possa ser lido ou alterado através da fronteira controlada da própria classe**.

Antigamente, programadores JS usavam um sublinhado `this._saldo` como "acordo de cavalheiros", mas o motor V8 continuava deixando qualquer um alterar `_saldo`. A partir do **ES2022**, o JavaScript ganhou **campos e métodos privados reais no nível do motor usando a cerquilha (`#`)**!

**Como `#` funciona no V8?** Todo campo privado precisa ser declarado no topo do corpo da `class` (ex.: `#saldoSatoshis = 0;`). O *parser* do JavaScript trata `#saldoSatoshis` como uma tabela interna exclusiva daquela classe: tentar escrever `carteira.#saldoSatoshis` fora do `{ ... }` da classe nem sequer roda — é rejeitado imediatamente com `SyntaxError: Private field '#saldoSatoshis' must be declared in an enclosing class`, e `Object.keys(carteira)` não revela nenhum campo `#`!

```javascript
// Cenário análogo: cofre blindado com campo privado #pin
class CofreHotel {
  #pin;
  constructor(pinInicial) {
    this.#pin = pinInicial;
  }
  destrancar(tentativa) {
    return tentativa === this.#pin;
  }
}
const cofre = new CofreHotel("4815");
console.log(cofre.destrancar("4815"), Object.keys(cofre)); // true []
```

## 📝 O que fazer
1. Crie `class CarteiraCripto` declarando no topo da classe os campos privados `#proprietario;` e `#saldoSatoshis = 0;`.
2. No `constructor(proprietario, saldoInicial = 0)`, grave `this.#proprietario = proprietario;` e, se `saldoInicial > 0`, atribua a `this.#saldoSatoshis`.
3. Implemente `receber(satoshis)`, `gastar(satoshis)` (retornando `true`/`false` conforme saldo disponível) e `consultarExtrato()` retornando `` `Carteira de ${this.#proprietario} | Saldo protegido: ${this.#saldoSatoshis} sats` ``. Teste criando a carteira de `"Satoshi"` com `5000` iniciais, recebendo `2500`, tentando gastar `1000` (aprovado, restando `6500`) e tentando gastar `8000` (bloqueado por saldo insuficiente), imprimindo também `Object.keys(carteira).length`!

## 💡 Dica
Não confunda `this.saldoSatoshis` (sem `#`) com `this.#saldoSatoshis` (com `#`) dentro dos métodos! Esquecer o `#` em uma linha cria acidentalmente uma propriedade pública paralela em vez de atualizar o campo privado!

## ✅ Resultado esperado
```text
Gasto de 1000 sats aprovado? true
Gasto de 8000 sats aprovado? false
Carteira de Satoshi | Saldo protegido: 6500 sats
Propriedades públicas expostas (Object.keys): 0
```
