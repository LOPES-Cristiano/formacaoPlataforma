# Exercício 76 — Lançando Validações e Criando Exceções de Domínio Customizadas

## 🎯 Objetivo
Proteger invariantes de objetos lançando exceções com `throw` e modelar erros expressivos de negócio criando uma exceção de domínio customizada.

## 📖 Conceito (Aprenda antes de codar)
No exercício anterior você **capturou** exceções lançadas pelo próprio Java. Agora você vai dar um salto profissional: **lançar suas próprias exceções** (`throw new ...`) dentro dos métodos das suas classes quando alguém violar uma regra de negócio!

Boas práticas de mercado dividem as validações em dois níveis:
1. **Argumentos ilegais básicos** (como valor negativo, nulo ou vazio): reutilizamos exceções padrão da biblioteca Java, especialmente **`IllegalArgumentException`**.
2. **Regras ricas do domínio do negócio** (como falta de limite, estoque esgotado ou conta bloqueada): criamos uma **Exceção de Domínio Customizada** herdando de `RuntimeException` (exceção *unchecked*), carregando dados úteis do problema e uma mensagem clara!

```java
static class LimiteExcedidoException extends RuntimeException {
    public LimiteExcedidoException(double limite, double tentativa) {
        super(String.format(Locale.US,
            "Limite R$ %.2f excedido na tentativa de R$ %.2f", limite, tentativa));
    }
}
```

Repare como isso conecta Herança (`extends RuntimeException` + `super(mensagem)`) e Encapsulamento do Módulo 4: em vez de imprimir `System.out.println` escondido dentro da entidade `CarteiraDigital`, a entidade **aborta a operação inválida** com `throw`, impedindo que o saldo fique corrompido!

## 📝 O que fazer
1. Complete `SaldoInsuficienteException extends RuntimeException` passando ao `super(...)` a mensagem formatada com `Locale.US`: `"Saldo insuficiente: disponivel R$ %.2f, solicitado R$ %.2f"`.
2. No método `sacar(double valor)` de `CarteiraDigital`, valide: se `valor <= 0`, lance `new IllegalArgumentException("Valor de saque deve ser positivo")`; se `valor > saldo`, lance `new SaldoInsuficienteException(saldo, valor)`; caso contrário, desconte `valor` do `saldo`.
3. Implemente o método auxiliar `tentarSaque(CarteiraDigital carteira, double valor)` no `Exercicio76` que tenta sacar e imprime com `Locale.US`: `"Saque de R$ %.2f realizado | Saldo: R$ %.2f%n"`, ou captura `IllegalArgumentException | SaldoInsuficienteException e` imprimindo `"Operacao recusada -> " + e.getMessage()`.
4. No `main`, crie uma `CarteiraDigital(500.00)` e chame `tentarSaque` para `150.00`, `-20.00` e `400.00`.

## 💡 Dica
Note o poder do *multi-catch* `catch (IllegalArgumentException | SaldoInsuficienteException e)`: quando dois tipos diferentes de exceção têm o mesmo tratamento de log/resposta, você evita duplicar blocos `catch`!

## ✅ Resultado esperado
```text
Saque de R$ 150.00 realizado | Saldo: R$ 350.00
Operacao recusada -> Valor de saque deve ser positivo
Operacao recusada -> Saldo insuficiente: disponivel R$ 350.00, solicitado R$ 400.00
```
