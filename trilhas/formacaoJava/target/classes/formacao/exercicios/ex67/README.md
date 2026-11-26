# Exercício 67 — Pegadinha #13 (Caça-Bug) — `ConcurrentModificationException` no `for-each` vs `removeIf`

## 🎯 Objetivo
Compreender por que remover elementos diretamente de uma `List` dentro de um `for-each` dispara `ConcurrentModificationException` e aplicar a solução moderna `removeIf`.

## 📖 Conceito (Aprenda antes de codar)
Bem-vindo à **Pegadinha #13**, campeã absoluta de bugs em produção! Você tem uma `List<String>` em uma única thread, abre um `for (String item : lista)` e, quando encontra um item inválido, chama `lista.remove(item)`. O código compila sem nenhum aviso, mas ao rodar explode com **`ConcurrentModificationException`**!

Por que "Concurrent" se não há múltiplas threads? Porque o `for-each` é traduzido pelo compilador para um objeto `Iterator`. Esse `Iterator` guarda o número esperado de modificações estruturais da lista (`modCount`). Quando você chama `lista.remove(item)` diretamente na lista (por fora do `Iterator`), o tamanho muda pelas costas dele e, na volta seguinte, o mecanismo *fail-fast* aborta imediatamente para evitar pular elementos ou ler posições deslocadas!

```java
List<String> logs = new ArrayList<>(List.of("OK:1", "ERRO:A", "ERRO:B", "OK:2"));

// ERRADO: explode com ConcurrentModificationException!
// for (String log : logs) {
//     if (log.startsWith("ERRO:")) logs.remove(log);
// }

// CERTO E MODERNO (Java 8+ / Java 25): removeIf percorre e limpa com segurança!
logs.removeIf(log -> log.startsWith("ERRO:"));
```

*(Curiosidade extra: até mesmo um `for` clássico crescente `i++` falharia se houvesse dois `"ERRO:"` seguidos, porque ao remover o índice `1`, o segundo erro escorrega para o índice `1` enquanto `i` avança para `2`, pulando-o! O `removeIf` resolve tudo isso de uma só vez.)*

## 📝 O que fazer
1. Analise `Exercicio67.java` e veja a lista `logs` com 6 entradas (incluindo duas entradas `"ERRO:"` seguidas, que quebrariam tanto `for-each` quanto `for` crescente ingênuo!).
2. Guarde `int antes = logs.size()`.
3. Substitua o bloco bugado comentado por `logs.removeIf(log -> log.startsWith("ERRO:"))`.
4. Calcule `int removidos = antes - logs.size()` e imprima o total antes da limpeza, quantos foram removidos e os logs saudáveis restantes.

## 💡 Dica
O método `removeIf(...)` inclusive retorna um `boolean` indicando se pelo menos um elemento foi removido da coleção!

## ✅ Resultado esperado
```text
Total antes da limpeza: 6
Removidos: 3
Logs saudaveis restantes: [OK:Login, OK:Checkout, OK:Logout]
```
