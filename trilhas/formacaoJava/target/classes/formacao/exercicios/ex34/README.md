# Exercício 34 — Desafio de Condicionais — Motor de Aprovação de Pedido Comercial

## 🎯 Objetivo
Construir um motor completo de análise de pedidos B2B combinando validação de curto-circuito, *Switch Expression*, variáveis booleanas explicativas e faixas `if / else if / else`.

## 📖 Conceito (Aprenda antes de codar)
Em sistemas de e-commerce corporativo (B2B) e fintechs, um **Motor de Regras de Aprovação** decide em milissegundos se um pedido pode ser faturado automaticamente, se precisa passar pela mesa de análise humana ou se deve ser bloqueado na hora. Para que esse código seja auditável e livre de bugs, combinamos todas as boas práticas de condicionais em camadas claras:

1. **Higienização e curto-circuito**: validar campos opcionais (como cupom corporativo) com `cupom != null && !cupom.isBlank()` antes de compará-lo.
2. **Switch Expression para tabelas de políticas**: transformar o meio de pagamento em percentual de desconto/acréscimo sem cascatas confusas.
3. **Árvore de decisão mutuamente exclusiva (`if / else if / else`)**: testar primeiro os critérios eliminatórios (*hard blocks*, como CNPJ irregular ou valor inválido), depois os casos que exigem revisão manual (ex.: pedido de alto valor para cliente novo), e finalmente a aprovação automática!

```java
public class ExemploTriagem {
    public static void main(String[] args) {
        boolean cadastroAtivo = true;
        double total = 12000.0;
        boolean clienteAntigo = false;

        String parecer;
        if (!cadastroAtivo || total <= 0) {
            parecer = "REPROVADO";
        } else if (total > 10000.0 && !clienteAntigo) {
            parecer = "ANALISE_MANUAL";
        } else {
            parecer = "APROVADO_AUTOMATICO";
        }
        System.out.println("Parecer: " + parecer);
    }
}
```

## 📝 O que fazer
1. Valide com curto-circuito se `cupomInformado` (`"CORP10"`) não é nulo, não está em branco e é igual a `"CORP10"`, definindo `double percentualCupom` via ternário (`0.10` se válido, senão `0.0`).
2. Use uma *Switch Expression* sobre `meioPagamento` (`"PIX"`) para obter `double descontoMeio`: `"PIX" -> 0.05`, `"BOLETO" -> 0.02`, `"CARTAO" -> 0.0`, `default -> 0.0`.
3. Calcule `double valorLiquido = valorBruto * (1.0 - percentualCupom - descontoMeio);` (para `valorBruto = 8000.0`, com `10% + 5% = 15%` de desconto, resultará em `6800.00`).
4. Classifique `String statusPedido` com `if / else if / else`: se `!cnpjAtivo || valorLiquido <= 0` -> `"REPROVADO"`; senão se `valorLiquido > 5000.0 && !clienteHistorico` -> `"ANALISE_MANUAL"`; senão -> `"APROVADO_AUTOMATICO"`, e imprima o laudo de 3 linhas.

## 💡 Dica
Nos dados iniciais, `valorLiquido` fica em `6800.00` (`> 5000.0`) e `clienteHistorico` é `false`. Por isso o motor deve encaminhar o pedido com segurança para `ANALISE_MANUAL`!

## ✅ Resultado esperado
```text
Cupom CORP10 aplicado: true | Meio: PIX
Valor liquido do pedido: R$ 6800.00
Decisao do motor: ANALISE_MANUAL
```
