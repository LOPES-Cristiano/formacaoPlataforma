# Exercício 49 — Contratos Desacoplados com interface (MeioPagamento -> Pix e Cartão)

## 🎯 Objetivo
Projetar arquiteturas flexíveis e desacopladas com `interface`, `implements` e métodos `default`, compreendendo quando escolher `interface` vs `abstract class`.

## 📖 Conceito (Aprenda antes de codar)
Qual é a diferença real entre `abstract class` e **`interface`** em Java?
- Uma **`abstract class`** representa ancestralidade compartilhada (*"É-Um"*): ela pode guardar atributos de estado (`private final String destinatario`), ter construtor, mas em Java uma classe só pode dar `extends` em **uma única** superclasse.
- Uma **`interface`** é um **contrato puro de capacidade (*"Sabe-Fazer"*)**: ela não guarda estado de instância nem tem construtor, e uma mesma classe pode assinar **várias interfaces** ao mesmo tempo (`class Servico implements Autenticavel, Auditavel`)!

Em sistemas modernos (como Spring Boot), quase toda comunicação entre camadas acontece via interfaces (**Inversão de Dependência**): o serviço de Checkout não depende de `PagamentoPix` nem de `PagamentoCartao` concretos — ele conversa apenas com a interface `MeioPagamento`! Além dos métodos abstratos do contrato, desde o Java 8 interfaces também suportam métodos **`default`**, permitindo oferecer comportamentos utilitários padrão derivados do próprio contrato:

```java
interface ExportadorDados {
    String formato();
    String serializar(String dado);

    default String cabecalhoPadrao() {
        return "Exportacao formato: " + formato();
    }
}
```

## 📝 O que fazer
1. Declare `interface MeioPagamento` com os métodos `String nomeModalidade()`, `boolean autorizar(double valor)` e um método `default String gerarRecibo(double valor)` que retorne `String.format(Locale.US, "[%s] Pagamento de R$ %.2f autorizado: %s", nomeModalidade(), valor, autorizar(valor))`.
2. Crie `class PagamentoPix implements MeioPagamento` com `private final double saldoConta`: retorna nome `"PIX"` e autoriza se `valor > 0 && saldoConta >= valor`.
3. Crie `class PagamentoCartaoCredito implements MeioPagamento` com `private final double limiteDisponivel`: retorna nome `"CARTAO"` e autoriza se `valor > 0 && limiteDisponivel >= valor`.
4. No `main`, processe uma compra de `320.00` em `PagamentoPix(500.00)` e outra de `1200.00` em `PagamentoCartaoCredito(1000.00)` através de um método `static void processarCheckout(MeioPagamento meio, double valor)` que imprima `meio.gerarRecibo(valor)`.

## 💡 Dica
Em uma `interface`, todo método sem corpo já é implicitamente `public abstract`! Portanto, nas classes que usam `implements MeioPagamento`, os métodos sobrescritos precisam obrigatoriamente ter visibilidade `public` (`@Override public boolean autorizar(...)`).

## ✅ Resultado esperado
```text
[PIX] Pagamento de R$ 320.00 autorizado: true
[CARTAO] Pagamento de R$ 1200.00 autorizado: false
```
