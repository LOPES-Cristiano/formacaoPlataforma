# Exercício 46 — Pilar 3 (Herança) — extends e super (Funcionario e Gerente)

## 🎯 Objetivo
Aplicar o 3º Pilar da POO (Herança) especializando classes em uma relação genuína *É-Um* com `extends`, reutilizando construtores e comportamentos da superclasse com `super`.

## 📖 Conceito (Aprenda antes de codar)
O **Pilar 3 — Herança** permite criar uma classe especializada (**subclasse / classe filha**) a partir de uma classe mais geral (**superclasse / classe mãe**) usando a palavra-chave **`extends`**. Diferente da Composição (*"Tem-Um"*), a Herança modela uma relação estrita de identidade ***"É-Um" (Is-A)***: um `Gerente` **é um** `Funcionario` (possui nome, salário-base e matrícula como qualquer funcionário, além de responsabilidades e bônus próprios de liderança).

Como os atributos da superclasse continuam bem encapsulados como `private`, a subclasse inicializa a parte herdada chamando o construtor da mãe na **primeira linha** do seu construtor com **`super(nome, salarioBase);`**. E quando o `Gerente` especializa o cálculo de pagamento sobrescrevendo `@Override calcularRemuneracao()`, ele não precisa duplicar a fórmula base — basta somar `super.calcularRemuneracao() + bonusLideranca`!

```java
class ContaBase {
    private final double saldo;
    ContaBase(double saldo) { this.saldo = saldo; }
    public double calcularLimiteTotal() { return saldo; }
}

class ContaEspecial extends ContaBase {
    private final double chequeEspecial;

    ContaEspecial(double saldo, double chequeEspecial) {
        super(saldo); // Inicializa a parte ContaBase primeiro!
        this.chequeEspecial = chequeEspecial;
    }

    @Override
    public double calcularLimiteTotal() {
        return super.calcularLimiteTotal() + chequeEspecial;
    }
}
```

## 📝 O que fazer
1. Crie a superclasse `Funcionario` com `private final String nome`, `private final double salarioBase`, construtor, `getNome()` e `double calcularRemuneracao()` retornando `salarioBase`.
2. Crie a subclasse `Gerente extends Funcionario` adicionando `private final double bonusLideranca`.
3. No construtor `Gerente(String nome, double salarioBase, double bonusLideranca)`, chame `super(nome, salarioBase)` na primeira linha e salve `this.bonusLideranca`. Sobrescreva `@Override public double calcularRemuneracao()` somando `super.calcularRemuneracao() + bonusLideranca`.
4. No `main`, instancie uma `Funcionario("Carla", 4500.00)` e um `Gerente("Roberto", 8000.00, 2500.00)`, imprimindo a remuneração de ambos (com `Locale.US`).

## 💡 Dica
Sempre anote métodos sobrescritos com `@Override`! Essa anotação pede ao compilador para conferir se o método realmente existe com aquela assinatura na superclasse — se você errar uma letra (`calcularRemuneraco`), o `@Override` avisa na hora em vez de criar outro método silencioso!

## ✅ Resultado esperado
```text
Funcionario: Carla | Remuneracao: R$ 4500.00
Gerente: Roberto | Remuneracao: R$ 10500.00
```
