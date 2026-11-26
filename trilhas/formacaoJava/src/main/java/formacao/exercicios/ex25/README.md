# Exercício 25 — Operadores Relacionais e Casos de Borda (> vs >=)

## 🎯 Objetivo
Aplicar os 6 operadores relacionais (`>`, `>=`, `<`, `<=`, `==`, `!=`) com precisão cirúrgica nos valores de fronteira (*casos de borda*).

## 📖 Conceito (Aprenda antes de codar)
Os operadores relacionais comparam dois valores e devolvem sempre um resultado `boolean` (`true` ou `false`): maior que (`>`), maior ou igual a (`>=`), menor que (`<`), menor ou igual a (`<=`), igual a (`==`) e diferente de (`!=`). Parecem triviais à primeira vista, mas são protagonistas de uma categoria inteira de defeitos conhecida na engenharia de software como **erros por um (*off-by-one* / casos de borda)**.

Pense na promoção *"Frete grátis nas compras a partir de R$ 200,00"*. Se o programador distraído escrever `subtotal > 200.0`, o cliente que montou o carrinho com **exatos R$ 200,00** recebe `200.0 > 200.0 == false` e paga frete indevidamente! Da mesma forma, *"maior de idade (18 anos completos)"* exige `idade >= 18`, nunca `idade > 18`.

Por isso, sempre que escrever uma condição relacional, pergunte-se imediatamente: **"O que deve acontecer quando o valor for EXATAMENTE igual ao limite?"** Testar na fronteira exata separa sistemas amadores de sistemas profissionais:

```java
public class FronteiraEstoque {
    public static void main(String[] args) {
        int estoqueAtual = 5;
        int estoqueMinimo = 5;

        boolean precisaRepor = estoqueAtual <= estoqueMinimo; // Com 5 unidades ja dispara alerta!
        boolean estoqueZerado = estoqueAtual == 0;
        boolean temProduto = estoqueAtual != 0;

        System.out.println("Repor: " + precisaRepor + " | Zerado: " + estoqueZerado + " | Disponivel: " + temProduto);
    }
}
```

## 📝 O que fazer
1. Verifique se `idadeCliente = 18` já atingiu a maioridade (`>= 18`) em `boolean maiorDeIdade`.
2. Verifique se `subtotalCarrinho = 200.0` tem direito a frete grátis para compras a partir de `200.0` (`>= 200.0`) em `boolean ganhaFreteGratis`.
3. Dado `tentativasErradas = 3` e `LIMITE_BLOQUEIO = 3`, verifique se a conta ainda está abaixo do bloqueio (`< LIMITE_BLOQUEIO`) em `boolean podeTentarNovamente` e se `codigoStatus = 200` é diferente de erro `500` (`!= 500`) em `boolean servidorSaudavel`.
4. Imprima os quatro diagnósticos exatamente no formato esperado.

## 💡 Dica
Atenção à grafia dos operadores compostos: o sinal de igual vem SEMPRE por último (`>=`, `<=`, `!=`). Escrever `=>` ou `=<` é erro de sintaxe (em Java, `->` com hífen é usado em lambdas/switch, nunca em comparações!).

## ✅ Resultado esperado
```text
Maior de idade (18): true
Frete gratis (R$ 200.0): true
Pode tentar novamente (3 de 3): false
Servidor saudavel (status != 500): true
```
