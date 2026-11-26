# Exercício 31 — Operador Ternário (? :) com Clareza

## 🎯 Objetivo
Usar o operador condicional ternário (`condicao ? valorSeTrue : valorSeFalse`) para inicializar variáveis imutáveis concisas e formatar plurais sem código repetitivo.

## 📖 Conceito (Aprenda antes de codar)
O operador ternário `? :` é o único operador do Java que recebe **três operandos**: `condicao ? expressaoSeVerdadeiro : expressaoSeFalso`. Diferente do `if / else` tradicional (que é um *comando* de controle de fluxo e não devolve valor), o ternário é uma **expressão** — ou seja, ele avalia a condição e **produz diretamente um valor resultante** que pode inicializar uma variável `final` em uma única linha limpa!

Ele brilha especialmente em três situações do dia a dia:
1. Definir valores padrão ou taxas simples (`double frete = vip ? 0.0 : 19.90;`).
2. Escolher rótulos curtos de status (`ativo ? "ATIVO" : "INATIVO"`).
3. Concordância singular/plural em mensagens de interface (`qtd == 1 ? "1 arquivo" : qtd + " arquivos"`).

Por outro lado, **nunca aninhe um ternário dentro de outro** (`a ? b ? x : y : z`): quando houver três ou mais caminhos ou regras complexas, prefira `if / else if` ou `switch` moderno para manter a leitura imediata:

```java
public class ResumoAssinatura {
    public static void main(String[] args) {
        boolean planoAnual = true;
        int licencas = 1;

        final double mensalidade = planoAnual ? 39.90 : 49.90;
        final String textoLicencas = (licencas == 1) ? "1 licenca" : licencas + " licencas";

        System.out.println("Plano: R$ " + mensalidade + " (" + textoLicencas + ")");
    }
}
```

## 📝 O que fazer
1. Dado `double subtotal = 180.0;` e `int quantidadeItens = 1;`, use o operador ternário para definir `final double frete = (subtotal >= 150.0) ? 0.0 : 22.90;`.
2. Use o operador ternário para definir `final String modalidadeFrete = (frete == 0.0) ? "FRETE GRATIS" : "FRETE PADRAO";`.
3. Use o operador ternário para formatar o singular/plural em `final String resumoItens = (quantidadeItens == 1) ? "1 item" : quantidadeItens + " itens";`.
4. Imprima o resumo do carrinho exatamente no formato esperado (usando `printf` com `Locale.US` para duas casas no total `subtotal + frete`).

## 💡 Dica
Os dois lados depois do `?` e do `:` precisam ter tipos compatíveis com a variável que recebe o resultado. E lembre-se da lição do Módulo 2: evite misturar `int` primitivo de um lado e `Integer` possivelmente `null` do outro, pois isso força unboxing!

## ✅ Resultado esperado
```text
Carrinho: 1 item | Modalidade: FRETE GRATIS
Total a pagar: R$ 180.00
```
