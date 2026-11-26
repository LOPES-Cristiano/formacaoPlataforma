# Exercício 46 — Pilar 4 (Polimorfismo) — Sobrescrita de Métodos (`processarPagamento`)

## 🎯 Objetivo
Aplicar o 4º Pilar da POO (Polimorfismo) sobrescrevendo `processarPagamento` em diferentes subclasses para que o motor de cobrança opere sem condicionais `if / switch` por tipo.

## 📖 Conceito (Aprenda antes de codar)
Do grego *"muitas formas"*, o **4º Pilar da POO — Polimorfismo** permite que objetos de classes diferentes respondam **à mesma mensagem (mesma assinatura de método)** executando comportamentos especializados próprios!

Imagine um checkout sem polimorfismo: uma função gigante com `if (tipo === "PIX") ... else if (tipo === "CARTAO") ... else if (tipo === "BOLETO")`. Toda vez que a empresa adicionar *Apple Pay* ou *Pontos*, você precisa abrir e remendar o código central de cobrança, correndo risco de quebrar o que já funcionava!

Com **Polimorfismo por Sobrescrita (*Method Overriding*)**, criamos o contrato base `MeioPagamento` com `processarPagamento(valorCentavos)` e subclasses especializadas (`PagamentoPix`, `PagamentoCartaoCredito`, `PagamentoBoleto`). Por baixo dos panos, o motor V8 realiza **Despacho Dinâmico (*Dynamic Dispatch*)**: ao chamar `meio.processarPagamento(10000)`, ele consulta o protótipo real da instância em tempo de execução e aciona a implementação exata daquela subclasse, respeitando o *Princípio Aberto/Fechado (OCP)*!

```javascript
// Cenário análogo: despacho polimórfico de cálculo de frete
class Frete {
  calcular(pesoKg) {
    throw new Error("Implemente na subclasse");
  }
}
class FreteExpresso extends Frete {
  calcular(pesoKg) {
    return pesoKg * 12;
  }
}
class FreteEconomico extends Frete {
  calcular(pesoKg) {
    return pesoKg * 5;
  }
}
```

## 📝 O que fazer
1. Crie a superclasse `MeioPagamento` cujo método `processarPagamento(valorCentavos)` lança `new Error("Método processarPagamento deve ser sobrescrito")` (simulando um método abstrato em JS).
2. Crie três subclasses de `MeioPagamento` sobrescrevendo `processarPagamento(valorCentavos)`: `PagamentoPix` (aplica 5% de desconto: `Math.round(valorCentavos * 0.95)`), `PagamentoCartaoCredito` (`constructor(parcelas)`, acréscimo de 4% se `this.parcelas > 1`, senão `0%`) e `PagamentoBoleto` (soma tarifa fixa de emissão de `250` centavos = R$ 2,50), retornando as mensagens exatas do resultado esperado.
3. Crie a função polimórfica `executarCheckout(meioPagamento, valorCentavos)` (sem nenhum `if` por tipo!) que apenas retorna `meioPagamento.processarPagamento(valorCentavos)`, e processe uma compra de `10000` centavos (R$ 100,00) nos três meios.

## 💡 Dica
Como o JavaScript puro não tem a palavra-chave `abstract` do TypeScript/Java, lançar um `Error` no método da classe base é o idioma oficial da comunidade JS para obrigar toda nova subclasse a implementar o contrato!

## ✅ Resultado esperado
```text
[PIX] Desconto 5% aplicado -> Total cobrado: R$ 95.00
[CARTÃO 3x] Juros parcelamento 4% -> Total cobrado: R$ 104.00
[BOLETO] Taxa emissão R$ 2.50 -> Total cobrado: R$ 102.50
```
