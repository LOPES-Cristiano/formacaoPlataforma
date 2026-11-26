# Exercício 40 — Pilar 1 (Abstração) — Modelando uma ContaBancaria Realista

## 🎯 Objetivo
Aplicar o 1º Pilar da POO (Abstração) extraindo atributos essenciais e operações ricas de negócio (`depositar`, `sacar`, `transferirPara`) em vez de cálculos espalhados.

## 📖 Conceito (Aprenda antes de codar)
Entramos oficialmente nos **4 Pilares da Programação Orientada a Objetos**! O **Pilar 1 — Abstração** consiste em observar uma entidade complexa do mundo real e recortar **apenas os atributos e comportamentos relevantes para o domínio do nosso sistema**, descartando ruídos irrelevantes. Para um aplicativo médico, uma `Pessoa` tem tipo sanguíneo e histórico de alergias; para um sistema de entregas, a mesma `Pessoa` é abstraída apenas com nome, telefone e endereço!

Mais importante ainda: uma boa abstração não é um "saco de variáveis passivas" onde o `main` faz todas as contas na mão (`contaA.saldo -= 100; contaB.saldo += 100;`). Na boa POO seguimos o princípio **Tell, Don't Ask (Ordene ao objeto, não fique perguntando seus dados para fazer o trabalho dele)**: a própria `ContaBancaria` sabe como `depositar`, validar se há fundos para `sacar` e coordenar `transferirPara` outra conta!

```java
class CofreLoja {
    String filial;
    double saldo;

    CofreLoja(String filial, double saldoInicial) {
        this.filial = filial;
        this.saldo = saldoInicial;
    }

    boolean retirarSangria(double valor) {
        if (valor <= 0 || valor > saldo) {
            return false;
        }
        saldo -= valor;
        return true;
    }
}
```

## 📝 O que fazer
1. Crie a classe `ContaBancaria` com `String titular`, `double saldo` e construtor `ContaBancaria(String titular, double saldoInicial)`.
2. Implemente `void depositar(double valor)` (soma ao `saldo` apenas se `valor > 0`) e `boolean sacar(double valor)` (se `valor > 0 && saldo >= valor`, subtrai e retorna `true`; senão retorna `false`).
3. Implemente `boolean transferirPara(ContaBancaria destino, double valor)` reaproveitando `this.sacar(valor)`: se o saque der certo, chama `destino.depositar(valor)` e retorna `true`!
4. No `main`, crie a conta de `"Marina"` com `500.00` e a de `"Rafael"` com `200.00`, deposite `150.00` em Marina, transfira `300.00` de Marina para Rafael e imprima o resultado e os saldos finais (com `Locale.US`).

## 💡 Dica
Repare na beleza da composição de métodos dentro de `transferirPara`: ao escrever `if (this.sacar(valor)) { destino.depositar(valor); return true; }`, toda a regra de saldo suficiente e valor positivo já fica centralizada em um único lugar (`sacar`), sem duplicar `if`s!

## ✅ Resultado esperado
```text
Transferencia realizada: true
Titular: Marina | Saldo: R$ 350.00
Titular: Rafael | Saldo: R$ 500.00
```
