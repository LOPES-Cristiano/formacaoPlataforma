# Exercício 45 — Pilar 3 (Herança) — `extends` e `super()` (`Funcionario` e `LiderTecnico`)

## 🎯 Objetivo
Aplicar o 3º Pilar da POO (Herança — relação "É-Um") estendendo uma superclasse com `extends` e reutilizando construtor e métodos da base via `super`.

## 📖 Conceito (Aprenda antes de codar)
Quando uma classe especializada realmente **"É-Um"** tipo mais específico de outra classe — por exemplo, todo `LiderTecnico` **é um** `Funcionario`, compartilhando nome e salário-base, mas acrescentando adicional de liderança por tamanho de equipe — entramos no **3º Pilar da POO: Herança**!

Em JavaScript, `class LiderTecnico extends Funcionario` conecta a **Cadeia de Protótipos (*Prototype Chain*)**: `LiderTecnico.prototype` passa a delegar buscas de métodos para `Funcionario.prototype`. Assim, `lider instanceof LiderTecnico` e `lider instanceof Funcionario` são **ambos `true`**!

**Regra obrigatória do motor V8 em subclasses:** se a subclasse definir seu próprio `constructor`, ela **deve chamar `super(...)` ANTES de usar a palavra `this`**! Diferente de outras linguagens, no ES6 é o construtor da classe-mãe invocado por `super()` que efetivamente inicializa o vínculo do `this`; tentar escrever `this.tamanhoEquipe = 5` uma linha antes do `super()` dispara `ReferenceError: Must call super constructor in derived class before accessing 'this'`! Além do construtor, podemos chamar `super.metodo()` dentro de métodos para reaproveitar o cálculo original da mãe sem duplicar lógica.

```javascript
// Cenário análogo: Veiculo base e VeiculoEletrico especializado
class Veiculo {
  constructor(modelo) {
    this.modelo = modelo;
  }
  ficha() {
    return `Modelo: ${this.modelo}`;
  }
}
class VeiculoEletrico extends Veiculo {
  constructor(modelo, bateriaKwh) {
    super(modelo); // Obrigatório antes de usar 'this'!
    this.bateriaKwh = bateriaKwh;
  }
  ficha() {
    return `${super.ficha()} | Bateria: ${this.bateriaKwh}kWh`;
  }
}
```

## 📝 O que fazer
1. Crie a superclasse `Funcionario` com `constructor(nome, salarioBaseCentavos)`, método `calcularRemuneracaoCentavos()` retornando `this.salarioBaseCentavos` e método `descrever()` retornando `` `${this.nome} | Remuneração: R$ ${(this.calcularRemuneracaoCentavos() / 100).toFixed(2)}` ``.
2. Crie a subclasse `class LiderTecnico extends Funcionario` com `constructor(nome, salarioBaseCentavos, tamanhoEquipe)` chamando `super(nome, salarioBaseCentavos)` primeiro e gravando `this.tamanhoEquipe`.
3. Em `LiderTecnico`, sobrescreva `calcularRemuneracaoCentavos()` somando `super.calcularRemuneracaoCentavos() + this.tamanhoEquipe * 35000` (R$ 350,00 por pessoa liderada) e sobrescreva `descrever()` retornando `` `${super.descrever()} | Equipe: ${this.tamanhoEquipe} devs` ``. Instancie um `Funcionario` (`" Diego"` -> `"Diego"`, `500000`) e uma `LiderTecnico` (`"Sofia"`, `800000`, `4`), imprimindo as descrições e a prova da cadeia `instanceof`.

## 💡 Dica
Observe o efeito mágico de `this.calcularRemuneracaoCentavos()` dentro do `descrever()` da classe-mãe `Funcionario`: quando `super.descrever()` é chamado a partir de `Sofia` (`LiderTecnico`), o `this` continua sendo `Sofia`, então `super.descrever()` já calcula automaticamente os R$ 9.400,00 com bônus!

## ✅ Resultado esperado
```text
Diego | Remuneração: R$ 5000.00
Sofia | Remuneração: R$ 9400.00 | Equipe: 4 devs
Sofia é LiderTecnico? true | Sofia é Funcionario? true
```
