# Exercício 77 — `enum` Rico com Atributos e Métodos (`StatusPedido`)

## 🎯 Objetivo
Projetar um `enum` rico em Java com atributos imutáveis, construtor privado, métodos de comportamento e busca reversa por código numérico.

## 📖 Conceito (Aprenda antes de codar)
Muitos programadores iniciantes usam Strings soltas como `"PAGO"` ou números mágicos como `status == 3` para representar estados de um pedido. Basta alguém digitar `"pago"` em minúsculo em outra classe para surgir um bug silencioso! Em Java, um **`enum` não é apenas uma lista de nomes**: ele é uma **classe especial fechada** onde cada constante é uma instância única e imutável criada automaticamente quando a classe carrega!

Isso significa que um `enum` pode ter **atributos `private final`**, **construtor** (sempre privado em `enum`), **getters**, **métodos de regra de negócio** e métodos `static` de busca:

```java
enum Prioridade {
    BAIXA(1, 72),
    ALTA(2, 4);

    private final int codigo;
    private final int slaHoras;

    Prioridade(int codigo, int slaHoras) {
        this.codigo = codigo;
        this.slaHoras = slaHoras;
    }

    public boolean ehCritica() { return slaHoras <= 4; }
}
```

Colocar `permiteCancelamento` e `resumir()` diretamente dentro de `StatusPedido` elimina dezenas de `if / else` espalhados pelo sistema!

## 📝 O que fazer
1. Complete o `enum StatusPedido` com as 4 constantes na ordem exata: `AGUARDANDO_PAGAMENTO(1, "Aguardando pagamento", true)`, `PAGO(2, "Pagamento confirmado", true)`, `EM_TRANSPORTE(3, "Saiu para entrega", false)` e `ENTREGUE(4, "Pedido finalizado", false)`.
2. Adicione os atributos `private final int codigo`, `private final String descricao` e `private final boolean permiteCancelamento`, seu construtor, getters e o método `String resumir()` retornando `String.format("[%d] %s | Cancelavel: %s", codigo, descricao, permiteCancelamento)`.
3. Implemente `static StatusPedido porCodigo(int codigo)` varrendo `StatusPedido.values()` e lançando `IllegalArgumentException("Codigo invalido: " + codigo)` caso não exista.
4. No `main`, percorra `StatusPedido.values()` imprimindo `status.resumir()`, depois busque o código `3` com `StatusPedido.porCodigo(3)` e imprima sua constante e se permite cancelamento.

## 💡 Dica
Como cada constante de um `enum` é garantidamente uma instância única (*Singleton* por constante) na JVM, comparar enums é o **único** caso de objetos em que tanto `status == StatusPedido.PAGO` quanto `status.equals(StatusPedido.PAGO)` são 100% seguros (e `==` ainda evita `NullPointerException`)!

## ✅ Resultado esperado
```text
[1] Aguardando pagamento | Cancelavel: true
[2] Pagamento confirmado | Cancelavel: true
[3] Saiu para entrega | Cancelavel: false
[4] Pedido finalizado | Cancelavel: false
Busca codigo 3: EM_TRANSPORTE (pode cancelar? false)
```
