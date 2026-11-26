# Exercício 42 — Pilar 2 (Encapsulamento II) — Protegendo Invariantes Contra Estados Inválidos

## 🎯 Objetivo
Garantir invariantes de domínio (*Fail-Fast*) lançando `IllegalArgumentException` tanto no construtor quanto nos métodos quando regras de negócio forem violadas.

## 📖 Conceito (Aprenda antes de codar)
Ignorar silenciosamente um argumento inválido com `if (valor > 0)` às vezes esconde erros do chamador. Em sistemas corporativos robustos, aplicamos o princípio **Fail-Fast (Falhe Rápido)** para proteger as **Invariantes de Domínio** — verdades que jamais podem ser quebradas durante toda a vida útil de um objeto (por exemplo: *"não existe produto sem nome"*, *"não existe preço negativo"*, *"desconto promocional nunca ultrapassa 50%"*).

Se alguém tentar criar `new ProdutoCatalogo("", -10.0)` ou chamar `produto.aplicarDesconto(80.0)`, o objeto **se recusa terminantemente** lançando `throw new IllegalArgumentException("Mensagem clara do motivo");`! Dessa forma, um estado corrompido nunca chega ao banco de dados: ou o objeto nasce e permanece 100% válido em todos os instantes na Heap, ou a operação é abortada na origem!

```java
class IngressoEvento {
    private final String lote;
    private double valor;

    public IngressoEvento(String lote, double valor) {
        if (lote == null || lote.isBlank()) {
            throw new IllegalArgumentException("Lote obrigatorio");
        }
        if (valor <= 0) {
            throw new IllegalArgumentException("Valor deve ser positivo");
        }
        this.lote = lote;
        this.valor = valor;
    }
}
```

## 📝 O que fazer
1. Crie `class ProdutoCatalogo` com `private final String nome` e `private double preco`.
2. No construtor `ProdutoCatalogo(String nome, double preco)`, valide: se `nome == null || nome.isBlank()` ou `preco <= 0`, lance `IllegalArgumentException`.
3. Crie `aplicarDescontoPercentual(double percentual)`: se `percentual <= 0 || percentual > 50.0`, lance `new IllegalArgumentException("Desconto permitido apenas entre 0.1% e 50.0%")`; caso contrário, reduza `this.preco`.
4. No `main`, crie `new ProdutoCatalogo("Monitor 4K", 2000.00)`, aplique `15.0%` de desconto válido, e depois tente aplicar `80.0%` dentro de um `try / catch (IllegalArgumentException e)` imprimindo a mensagem capturada e o preço preservado (`1700.00`).

## 💡 Dica
Perceba como o `try / catch` no `main` comprova a proteção da invariante: quando a tentativa abusiva de `80%` lança exceção, a linha `this.preco = ...` nunca chega a ser executada e o preço anterior (`R$ 1700.00`) permanece intacto!

## ✅ Resultado esperado
```text
Preco apos 15% off: R$ 1700.00
Bloqueio de invariante: Desconto permitido apenas entre 0.1% e 50.0%
Preco preservado: R$ 1700.00
```
