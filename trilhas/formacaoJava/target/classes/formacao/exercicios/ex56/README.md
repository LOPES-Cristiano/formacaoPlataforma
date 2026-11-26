# Exercício 56 — Pegadinha #10 (Caça-Bug) — Erro *Off-by-One* (`<` vs `<=`) e `String` em Loop vs `StringBuilder`

## 🎯 Objetivo
Corrigir dois bugs clássicos em laços: o erro de fronteira *Off-by-One* (executar 1 vez a mais ou começar no índice errado) e a concatenação custosa de `String` com `+=` substituindo-a por `StringBuilder`.

## 📖 Conceito (Aprenda antes de codar)
Bem-vindo à **Pegadinha #10**! Dois problemas aparecem o tempo todo em revisões de código Java júnior quando o assunto é laço de repetição:

**1. Erro *Off-by-One* ("errar por um")**: Acontece quando confundimos `0` com `1` na inicialização ou `<` com `<=` na condição. Por exemplo: `for (int i = 0; i <= 5; i++)` **não** executa 5 vezes — executa **6 vezes** (`0, 1, 2, 3, 4, 5`)! Outro sintoma clássico de *off-by-one* é colar um separador (`" | "`) após todos os itens, deixando um `" | "` pendurado sobrando no final da frase.

**2. Concatenar `String` com `+=` em loop**: Lembra do Módulo 2, onde vimos que `String` em Java é **imutável**? Quando você faz `texto += item` dentro de um laço de 10.000 voltas, o Java precisa criar 10.000 objetos `String` novos na memória Heap, copiando todos os caracteres anteriores a cada volta! A solução padrão do Java é a classe mutável **`StringBuilder`**, que acumula caracteres num único buffer interno com o método `.append(...)` e gera a `String` final uma única vez com `.toString()`.

```java
StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 3; i++) {
    if (i > 1) {
        sb.append(" | "); // Separador só ANTES do 2º item em diante!
    }
    sb.append("ID-").append(i);
}
String linha = sb.toString(); // "ID-1 | ID-2 | ID-3" (sem sobra no final!)
```

## 📝 O que fazer
1. Execute ou inspecione o código atual de `Exercicio56.java` e observe os 3 defeitos: ele começa em `0` com `<= totalEtiquetas` (gerando 6 etiquetas em vez de 5), usa `String +=` em loop e deixa `" | "` sobrando no final!
2. Refatore o código substituindo `String linha = ""` por um `StringBuilder`.
3. Corrija os limites do laço `for` para gerar exatamente as `5` etiquetas de `ITEM-1` até `ITEM-5`, adicionando o separador `" | "` apenas entre os itens (sem sobra no início nem no fim).
4. Imprima a quantidade real gerada, a `String` final construída pelo `StringBuilder` e o `.length()` dela (`42`).

## 💡 Dica
O padrão `if (i > 1) { sb.append(" | "); }` (ou `if (!sb.isEmpty())`) é a maneira mais limpa e à prova de erros para juntar elementos com delimitador em um `StringBuilder`!

## ✅ Resultado esperado
```text
Total de etiquetas geradas: 5
Linha formatada: ITEM-1 | ITEM-2 | ITEM-3 | ITEM-4 | ITEM-5
Tamanho do texto: 42
```
