# Exercício 05 — Caractere Único (char e Tabela Unicode) vs boolean

## 🎯 Objetivo
Completar o domínio dos 8 tipos primitivos explorando o `char` (aspas simples e códigos numéricos Unicode) e o `boolean` estrito (`true` / `false`).

## 📖 Conceito (Aprenda antes de codar)
Com `char` e `boolean`, você fecha a lista completa dos **8 tipos primitivos do Java** (`byte`, `short`, `int`, `long`, `float`, `double`, `char` e `boolean`). O tipo `char` ocupa **2 bytes (16 bits sem sinal, de `0` a `65.535`)** e guarda uma única unidade de código **UTF-16 (Unicode)**. Atenção à sintaxe: `char` usa obrigatoriamente **aspas simples** (`'A'`), enquanto **aspas duplas** (`"A"`) criam um objeto `String`!

Por baixo dos panos, o computador não guarda desenhos de letras na memória: ele guarda números inteiros mapeados na tabela Unicode/ASCII (por exemplo, `'A'` vale `65`, `'B'` vale `66`, `'a'` vale `97` e `'0'` vale `48`). Por isso, atribuir um `char` a um `int` revela seu código numérico, e somar `1` ao código de `'A'` com conversão explícita `(char)` avança para a letra `'B'`!

Já o `boolean` representa apenas dois estados lógicos possíveis: `true` ou `false`. Diferente de C, Python ou JavaScript, o Java **não aceita** números como valores lógicos: `boolean ativo = 1;` ou `if (1)` são erros de compilação imediatos. Essa rigidez protege o código contra bugs sutis de conversão implícita:

```java
public class CrachaAcesso {
    public static void main(String[] args) {
        char bloco = 'C';
        int codigoAscii = bloco; // 'C' na tabela Unicode vale 67
        boolean portariaLiberada = true;

        System.out.println("Bloco: " + bloco + " (codigo " + codigoAscii + ")");
        System.out.println("Acesso liberado: " + portariaLiberada);
    }
}
```

## 📝 O que fazer
1. Declare `char categoria = 'A';` (usando aspas simples).
2. Descubra o código numérico Unicode de `categoria` guardando-o em `int codigoUnicode = categoria;`.
3. Calcule a próxima letra do alfabeto com `char proximaCategoria = (char) (categoria + 1);`.
4. Declare `boolean certificadoAtivo = true;` e imprima todas as informações no formato esperado.

## 💡 Dica
Nunca confunda `'A'` (`char` primitivo na Stack) com `"A"` (`String` na Heap). Além disso, se você fizer `System.out.println(categoria + 1)` sem converter de volta para `(char)`, o Java imprimirá `66` em vez de `B` porque a soma promove o resultado para `int`!

## ✅ Resultado esperado
```text
Categoria atual: A (Unicode: 65)
Proxima categoria: B
Certificado ativo: true
```
