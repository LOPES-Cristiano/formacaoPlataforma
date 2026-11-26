# Exercício 30 — Precedência entre && e || e Variáveis Booleanas Explicativas

## 🎯 Objetivo
Evitar bugs silenciosos de precedência entre `&&` e `||` e escrever condições legíveis extraindo variáveis booleanas explicativas.

## 📖 Conceito (Aprenda antes de codar)
Você sabia que, assim como a multiplicação `*` tem prioridade sobre a soma `+` na matemática, em Java **o operador `&&` tem precedência maior do que o `||`**? Isso pega até programadores experientes de surpresa! Imagine a regra comercial: *"Ganha brinde quem (for assinante VIP OU gastar R$ 300+) E não estiver inadimplente"*.

Se alguém escrever sem parênteses `assinanteVip || valorCompra >= 300 && !inadimplente`, o compilador agrupa o `&&` primeiro: `assinanteVip || (valorCompra >= 300 && !inadimplente)`! Resultado desastroso: um assinante VIP **inadimplente** ganha o brinde mesmo devendo, porque `assinanteVip` sozinho à esquerda do `||` já retorna `true`!

Melhor ainda do que empilhar parênteses difíceis de ler dentro do `if` é aplicar a técnica de **Variáveis Booleanas Explicativas** (*Extract Explaining Variable*): você quebra cada pedaço da regra em uma variável `boolean` com nome de domínio claro e depois monta um `if` cristalino:

```java
public class PoliticaEmprestimo {
    public static void main(String[] args) {
        boolean servidorPublico = true;
        double rendaMensal = 2500.0;
        boolean nomeLimpo = false;

        boolean perfilElegivel = servidorPublico || rendaMensal >= 5000.0;
        boolean cadastroRegular = nomeLimpo;
        boolean emprestimoAprovado = perfilElegivel && cadastroRegular; // Impossivel errar a precedencia!

        System.out.println("Perfil: " + perfilElegivel + " | Aprovado: " + emprestimoAprovado);
    }
}
```

## 📝 O que fazer
1. Crie a variável explicativa `boolean atingeCriterioComercial = clienteRecorrente || valorPedido >= 300.0;`.
2. Crie a variável explicativa `boolean pagamentoQualificado = pagamentoViaPix && !possuiPendenciaFinanceira;`.
3. Combine ambas em `boolean ganhaDescontoEspecial = atingeCriterioComercial && pagamentoQualificado;`.
4. Imprima os três indicadores exatamente como mostrado no resultado esperado.

## 💡 Dica
Observe os dados do exercício: `clienteRecorrente = true` e `possuiPendenciaFinanceira = true`. Se você escrevesse tudo numa linha só sem parênteses (`clienteRecorrente || valorPedido >= 300.0 && pagamentoViaPix && !possuiPendenciaFinanceira`), a precedência do `&&` aprovaria indevidamente um cliente com pendência financeira!

## ✅ Resultado esperado
```text
Criterio comercial atendido: true
Pagamento qualificado e sem pendencia: false
Desconto especial liberado: false
```
