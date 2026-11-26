# Exercício 42 — Pilar 2 (Encapsulamento II) — `get` / `set` com Validação de Invariantes

## 🎯 Objetivo
Combinar campos privados `#` com *getters* (`get`) e *setters* (`set`) para impor invariantes de domínio e expor propriedades calculadas somente leitura.

## 📖 Conceito (Aprenda antes de codar)
Em Engenharia de Software, uma **Invariante de Classe** é uma regra que **jamais pode ser violada em nenhum instante de vida do objeto** (por exemplo, um termostato industrial nunca pode operar fora da faixa de `-50 °C` a `150 °C`). Como permitir uma sintaxe natural de leitura/atribuição (`sensor.temperatura = 20`) sem abrir mão de validar cada mudança? Com **Accessors (`get` e `set`)**!

Por baixo dos panos, quando você declara `get temperaturaCelsius()` e `set temperaturaCelsius(novoValor)` em uma `class`, o motor V8 registra um *Accessor Property Descriptor* no protótipo da classe. Quem usa o objeto por fora escreve `termostato.temperaturaCelsius = -10` (sem parênteses, como se fosse um atributo comum!), mas o motor intercepta a atribuição e dispara sua função `set`, que barra valores ilegais lançando um `RangeError` antes de tocar em `#temperaturaCelsius`!

E se você declarar **apenas o `get`** (sem `set`), como `get temperaturaKelvin()`, você cria uma **propriedade computada somente leitura** sempre sincronizada com o estado privado!

```javascript
// Cenário análogo: porcentagem garantida entre 0 e 100 via setter
class BarraProgresso {
  #percentual = 0;
  get percentual() {
    return this.#percentual;
  }
  set percentual(valor) {
    if (valor < 0 || valor > 100) throw new RangeError("Percentual inválido");
    this.#percentual = valor;
  }
}
```

## 📝 O que fazer
1. Crie `class TermostatoIndustrial` com campo privado `#temperaturaCelsius = 0;`.
2. Implemente `get temperaturaCelsius()` (retornando `#temperaturaCelsius`), `get temperaturaKelvin()` (retornando `this.#temperaturaCelsius + 273.15`) e `set temperaturaCelsius(novoValor)` que lança `new RangeError("Temperatura fora da faixa segura (-50 a 150 °C)")` caso `typeof novoValor !== "number" || Number.isNaN(novoValor) || novoValor < -50 || novoValor > 150`.
3. No `constructor(temperaturaInicial)`, atribua `this.temperaturaCelsius = temperaturaInicial;` (acionando o próprio `set` já na criação!). Instancie com `25`, atualize para `-10`, tente atribuir `200` dentro de um `try / catch` imprimindo `erro.message`, e comprove na última linha que a temperatura permaneceu intacta em `-10 °C`!

## 💡 Dica
Armadilha clássica de recursão infinita (`RangeError: Maximum call stack size exceeded`): se o seu getter/setter se chama `temperaturaCelsius`, o campo interno **precisa ter outro nome** (como `#temperaturaCelsius`). Se dentro de `set temperaturaCelsius(v)` você escrever `this.temperaturaCelsius = v` (sem `#`), o setter chama a si mesmo infinitamente!

## ✅ Resultado esperado
```text
Inicial -> 25°C | 298.15K
Ajustado -> -10°C | 263.15K
Invariante protegida: Temperatura fora da faixa segura (-50 a 150 °C)
Estado preservado após erro: -10°C
```
