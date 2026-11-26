# Exercício 57 — Laços + Classes — Simulando Rodadas e Eventos de Domínio

## 🎯 Objetivo
Unir encapsulamento orientado a objetos com laços de repetição para simular múltiplas rodadas de eventos alterando o estado interno de uma entidade.

## 📖 Conceito (Aprenda antes de codar)
Em sistemas reais (motores de jogos, simuladores financeiros, filas de workers), o laço de repetição atua apenas como **orquestrador temporal**, enquanto as regras de negócio ficam protegidas dentro de métodos da classe de domínio. Assim evitamos espalhar `if/else` manipulando propriedades soltas no meio do `for`.

Ao encapsular atributos sensíveis com campos privados (`#energia`, `#pontos`), garantimos que cada rodada só possa alterar o objeto respeitando suas invariantes — por exemplo, impedindo que a energia fique negativa e forçando automaticamente uma rodada de recuperação quando necessário.

```js
class Bateria {
  #carga = 100;
  consumir(uso) {
    if (this.#carga < uso) {
      this.#carga += 25;
      return "Recarga de emergencia (+25%)";
    }
    this.#carga -= uso;
    return `Uso aplicado (-${uso}%)`;
  }
  get carga() { return this.#carga; }
}
```

## 📝 O que fazer
1. Implemente na classe `Competidor` os campos privados `#energia = 100` e `#pontos = 0`, além do `constructor(nome)` salvando `this.nome = nome` e dos getters `energia` e `pontos`.
2. Implemente o método `executarRodada(custoEnergia, pontosDesafio)`: se `this.#energia < custoEnergia`, some `30` em `this.#energia` e retorne `"Descansou (+30 energia)"`; caso contrário, desconte `custoEnergia` de `this.#energia`, some `pontosDesafio` em `this.#pontos` e retorne `"Concluiu desafio (+X pts)"`.
3. Instancie `new Competidor("Ana")`, percorra o array `rodadas` numerando de `1` a `4` e imprima a cada volta: `Rodada N: <acao> | Energia: E | Pontos: P`.
4. Ao final do laço, imprima `Placar final de Ana -> P pts (Energia restante: E)`.

## 💡 Dica
Repare como na Rodada 3 a energia disponível (`15`) é menor que o custo (`30`), acionando o descanso (`15 + 30 = 45`), o que permite concluir a Rodada 4 (`custo: 40`)! Deixe essa decisão 100% dentro de `executarRodada` e mantenha o laço limpo.

## ✅ Resultado esperado
```text
Rodada 1: Concluiu desafio (+25 pts) | Energia: 60 | Pontos: 25
Rodada 2: Concluiu desafio (+30 pts) | Energia: 15 | Pontos: 55
Rodada 3: Descansou (+30 energia) | Energia: 45 | Pontos: 55
Rodada 4: Concluiu desafio (+35 pts) | Energia: 5 | Pontos: 90
Placar final de Ana -> 90 pts (Energia restante: 5)
```
