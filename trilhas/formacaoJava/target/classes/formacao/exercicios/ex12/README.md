# Exercício 12 — String Não É Primitivo! Imutabilidade e Métodos Essenciais

## 🎯 Objetivo
Entender por que `String` é um objeto imutável na Heap e encadear métodos essenciais (`trim`, `replace`, `toUpperCase`, `length`) guardando o novo retorno.

## 📖 Conceito (Aprenda antes de codar)
Repare em um detalhe visual que entrega um segredo importante da linguagem: todos os 8 tipos primitivos começam com letra minúscula (`int`, `double`, `boolean`, `char`...), mas **`String` começa com `S` maiúsculo**! Isso acontece porque `String` **não é um tipo primitivo** — ela é uma classe (`java.lang.String`) cujas instâncias vivem na memória **Heap**, encapsulando internamente um array compacto de bytes.

A propriedade mais importante de toda `String` em Java é a **imutabilidade**: uma vez criado na memória, o texto de um objeto `String` **jamais muda**. Quando você chama `texto.toUpperCase()` ou `texto.trim()`, o Java **não altera** a variável original; ele fabrica uma **nova `String`** na Heap com o resultado transformado e a devolve como retorno.

Por isso, escrever uma linha solta como `nome.toUpperCase();` sem guardar o resultado em uma variável é um erro clássico: a nova `String` nasce, ninguém guarda sua referência, e sua variável `nome` continua idêntica ao que era! Veja o jeito certo:

```java
public class HigienizadorEmail {
    public static void main(String[] args) {
        String bruto = "  Contato@Empresa.COM  ";
        bruto.trim(); // INUTIL sozinho! 'bruto' continua com espacos e maiusculas!

        String limpo = bruto.trim().toLowerCase(); // Encadeia e captura a nova String!
        System.out.println("Bruto: [" + bruto + "]");
        System.out.println("Limpo: " + limpo + " (" + limpo.length() + " chars)");
    }
}
```

## 📝 O que fazer
1. Mantenha `String entradaBruta = "  java_25_lts  ";` intacta para comprovar a imutabilidade.
2. Crie uma variável `String normalizada` encadeando sobre `entradaBruta`: `.trim()` (remove espaços das pontas), `.replace("_", "-")` e `.toUpperCase()`.
3. Imprima `Original intacta: [` + `entradaBruta` + `]`.
4. Imprima `Normalizada: ` + `normalizada` e na linha seguinte `Tamanho util: ` + `normalizada.length()`.

## 💡 Dica
O método `.trim()` (ou `.strip()`, que também reconhece espaços Unicode modernos desde o Java 11) limpa apenas espaços no início e no fim do texto, preservando o meio. E nunca esqueça de atribuir o resultado (`String nova = antiga.metodo();`), senão a transformação se perde!

## ✅ Resultado esperado
```text
Original intacta: [  java_25_lts  ]
Normalizada: JAVA-25-LTS
Tamanho util: 11
```
