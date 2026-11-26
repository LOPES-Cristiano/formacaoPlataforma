# Exercício 47 — Pilar 4 (Polimorfismo) — @Override e Comportamento Dinâmico (CalculadoraFrete)

## 🎯 Objetivo
Dominar o 4º Pilar da POO (Polimorfismo) tratando diferentes subclasses de forma uniforme através da referência da superclasse sem espalhar `if / switch` pelo sistema.

## 📖 Conceito (Aprenda antes de codar)
A palavra **Polimorfismo** vem do grego *"muitas formas"*: é a capacidade de um código cliente conversar com uma **referência genérica (superclasse ou interface)** e a JVM acionar automaticamente, **em tempo de execução (*Dynamic Dispatch*)**, a implementação específica do objeto real que está na Heap!

Pense num método `imprimirCotacao(ModalidadeFrete frete, double pesoKg)`. O parâmetro declarado é do tipo geral `ModalidadeFrete`. Quando passamos um `new FreteEconomico()` na primeira chamada, `frete.calcular(pesoKg)` executa a fórmula econômica; na linha seguinte, passamos um `new FreteExpresso()` para **o exato mesmo método**, e a JVM consulta a tabela virtual de métodos (*vtable*) do objeto na Heap e executa a fórmula expressa!

O impacto arquitetural disso é gigantesco (Princípio Aberto-Fechado — *Open/Closed Principle*): amanhã você pode criar `FreteDrone` sem precisar abrir nem alterar uma única linha da `CalculadoraFrete`, eliminando aqueles blocos gigantes de `if (tipo.equals("EXPRESSO")) ... else if ...`!

```java
class Imposto {
    public double calcular(double base) { return 0.0; }
}
class Iss extends Imposto {
    @Override public double calcular(double base) { return base * 0.05; }
}
class Icms extends Imposto {
    @Override public double calcular(double base) { return base * 0.18; }
}
```

## 📝 O que fazer
1. Crie a classe base `ModalidadeFrete` com `String nome()` retornando `"Padrao"` e `double calcular(double pesoKg)` retornando `pesoKg * 5.0`.
2. Crie três subclasses especializando `ModalidadeFrete` com `@Override`: `FreteEconomico` (`"Economico"`, `pesoKg * 3.0`), `FreteExpresso` (`"Expresso"`, `(pesoKg * 7.5) + 15.0`) e `FreteRetiradaLoja` (`"Retirada na Loja"`, `0.0`).
3. Em `Exercicio47`, crie o método polimórfico `static void exibirCotacao(ModalidadeFrete modalidade, double pesoKg)` que receba o supertipo `ModalidadeFrete` e imprima com `Locale.US`: `Modalidade: <nome> | Valor: R$ <valor>`.
4. No `main`, chame `exibirCotacao` passando instâncias das 3 subclasses para um pacote de `4.0` kg.

## 💡 Dica
Observe como na assinatura `exibirCotacao(ModalidadeFrete modalidade, double pesoKg)` o método não faz a menor ideia de quantas subclasses existem! Mesmo se você guardar `ModalidadeFrete f = new FreteExpresso();`, o método chamado na execução é SEMPRE o do objeto real na Heap (`FreteExpresso`), nunca o da variável da esquerda!

## ✅ Resultado esperado
```text
Modalidade: Economico | Valor: R$ 12.00
Modalidade: Expresso | Valor: R$ 45.00
Modalidade: Retirada na Loja | Valor: R$ 0.00
```
