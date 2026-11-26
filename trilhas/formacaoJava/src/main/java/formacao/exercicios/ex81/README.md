# Exercício 81 — Java `record` e Construtor Compacto com Validação

## 🎯 Objetivo
Substituir classes verbosas de transporte de dados por `record` imutáveis do Java moderno, utilizando construtores compactos para normalização e validação.

## 📖 Conceito (Aprenda antes de codar)
Lembra de quantas linhas escrevemos no Módulo 4 e no Exercício 70 para criar uma classe imutável bem comportada com atributos `private final`, construtor, getters, `equals()`, `hashCode()` e `toString()`? No Java moderno (consolidado no **Java 25**), o tipo **`record`** gera toda essa infraestrutura automaticamente em **uma única linha**, declarando explicitamente que aquela entidade é um portador transparente e imutável de dados!

Três particularidades importantes de um `record`:
1. **Métodos de acesso sem prefixo `get`**: em `record Ativo(String ticker, double preco)`, lemos `ativo.ticker()` e `ativo.preco()`.
2. **Igualdade por valor pronta de fábrica**: dois `record` com os mesmos valores nos componentes respondem `true` em `.equals()` e geram o mesmo `.hashCode()` (perfeitos para `Set` e chaves de `Map`!).
3. **Construtor Compacto (`public NomeDoRecord { ... }`)**: escrito **sem parênteses de parâmetros**, ele roda antes da gravação automática dos campos `final`, permitindo validar regras e higienizar parâmetros!

```java
record AtivoCarteira(String ticker, double precoUnitario, int quantidade) {
    public AtivoCarteira {
        if (ticker == null || ticker.isBlank()) throw new IllegalArgumentException("Ticker obrigatorio");
        ticker = ticker.strip().toUpperCase(); // Normaliza antes de gravar no atributo final!
        if (precoUnitario <= 0 || quantidade <= 0) {
            throw new IllegalArgumentException("Preco e quantidade devem ser positivos");
        }
    }

    public double valorPosicao() { return precoUnitario * quantidade; }
}
```

## 📝 O que fazer
1. Declare o `record AtivoCarteira(String ticker, double precoUnitario, int quantidade)` dentro de `Exercicio81`.
2. Implemente o **construtor compacto** validando `ticker == null || ticker.isBlank()` (`"Ticker obrigatorio"`), normalizando `ticker = ticker.strip().toUpperCase()`, e validando `precoUnitario <= 0 || quantidade <= 0` (`"Preco e quantidade devem ser positivos"`). Adicione também o método `double valorPosicao()`.
3. No `main`, instancie `a1 = new AtivoCarteira("  petr4 ", 36.50, 100)` e `a2 = new AtivoCarteira("PETR4", 36.50, 100)`.
4. Imprima `a1` (usando o `toString()` automático), sua `valorPosicao()` com `Locale.US`, o resultado de `a1.equals(a2)` e capture em `try/catch` a tentativa inválida `new AtivoCarteira("VALE3", -10.0, 50)` imprimindo a mensagem da exceção.

## 💡 Dica
No construtor compacto você **não** escreve `this.ticker = ticker;`! Basta reatribuir o próprio parâmetro `ticker = ticker.strip().toUpperCase();` e o compilador do Java grava automaticamente nos atributos `final` ao fechar a chave do construtor.

## ✅ Resultado esperado
```text
Record gerado: AtivoCarteira[ticker=PETR4, precoUnitario=36.5, quantidade=100]
Posicao total: R$ 3650.00
Igualdade por valor (a1.equals(a2))? true
Validacao bloqueou: Preco e quantidade devem ser positivos
```
