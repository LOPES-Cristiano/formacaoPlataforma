# Exercício 26 — Decisão Simples com if / else (Par ou Ímpar e Limite de Saldo)

## 🎯 Objetivo
Desviar o fluxo de execução do programa em dois caminhos alternativos com `if / else`, aplicando verificação de paridade (`% 2 == 0`) e validação financeira.

## 📖 Conceito (Aprenda antes de codar)
Até agora nossos programas executaram todas as linhas de cima para baixo, sem desvios. A estrutura `if (condicao) { ... } else { ... }` permite que a JVM escolha **apenas um entre dois blocos mutuamente exclusivos**: se a expressão booleana entre parênteses for `true`, o bloco do `if` roda e o `else` é ignorado; se for `false`, o `if` é pulado e o `else` assume o controle.

Uma boa prática inegociável em projetos profissionais é **usar chaves `{ }` sempre**, mesmo quando o `if` tem apenas uma linha dentro. Sem chaves, apenas a primeira instrução após o `if` pertence a ele; se outro desenvolvedor adicionar uma segunda linha indentada embaixo achando que faz parte do `if`, essa segunda linha rodará incondicionalmente (foi exatamente assim que surgiu a histórica falha de segurança *goto fail* da Apple!).

Veja como `if / else` resolve dois clássicos cotidianos — balanceamento de carga por número par/ímpar e validação antes de debitar saldo:

```java
public class ValidadorSaque {
    public static void main(String[] args) {
        int idRequisicao = 17;
        if (idRequisicao % 2 == 0) {
            System.out.println("Servidor Par");
        } else {
            System.out.println("Servidor Impar");
        }

        double saldo = 100.0;
        double saque = 60.0;
        if (saldo >= saque) {
            saldo -= saque;
            System.out.println("Saque aprovado! Novo saldo: " + saldo);
        } else {
            System.out.println("Saldo insuficiente!");
        }
    }
}
```

## 📝 O que fazer
1. Verifique com `if / else` se `numeroPedido = 42` é par (`numeroPedido % 2 == 0`): se for par, imprima `Rota de triagem: Fila A (par)`; caso contrário, `Rota de triagem: Fila B (impar)`.
2. Compare `saldoCarteira = 85.00` com `valorCompra = 100.00`: se `saldoCarteira >= valorCompra`, desconte o valor e imprima `Compra aprovada! Saldo restante: R$ ...`.
3. No `else` da compra, calcule quanto faltou (`valorCompra - saldoCarteira`) e imprima com `printf(Locale.US, ...)` a mensagem `Saldo insuficiente! Faltam R$ 15.00`.

## 💡 Dica
Cuidado para nunca colocar ponto e vírgula logo depois do parêntese do `if`: escrever `if (condicao); { ... }` encerra o `if` vazio no `;` e faz o bloco `{ ... }` executar sempre! E lembre-se: em Java usa-se `==` para comparar e `=` para atribuir.

## ✅ Resultado esperado
```text
Rota de triagem: Fila A (par)
Saldo insuficiente! Faltam R$ 15.00
```
