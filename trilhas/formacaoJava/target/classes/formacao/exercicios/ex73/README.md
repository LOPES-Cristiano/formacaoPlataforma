# Exercício 73 — Filas (FIFO) e Pilhas (LIFO) com `ArrayDeque`

## 🎯 Objetivo
Operar filas de atendimento (FIFO) e pilhas de histórico/desfazer (LIFO) utilizando a estrutura moderna de alta performance `Deque<T>` / `ArrayDeque<T>`.

## 📖 Conceito (Aprenda antes de codar)
Nem todo problema se resolve acessando posições arbitrárias: muitas vezes a **ordem de entrada e saída** é a própria regra de negócio! Existem duas disciplinas clássicas:

1. **Fila (*Queue* — FIFO: *First-In, First-Out*)**: o primeiro a entrar é o primeiro a ser atendido (como uma fila de suporte ou de impressão). Operações no `Deque`: **`offerLast(item)`** para entrar no fim da fila, **`pollFirst()`** para remover e retornar o primeiro da fila (retornando `null` se estiver vazia) e **`peekFirst()`** para espiar quem é o próximo sem remover.
2. **Pilha (*Stack* — LIFO: *Last-In, First-Out*)**: o último prato empilhado no topo é o primeiro a sair (como o botão *Desfazer / Ctrl+Z* de um editor ou o histórico de navegação). Operações no `Deque`: **`push(item)`** para empilhar no topo, **`pop()`** para desempilhar do topo e **`peek()`** para espiar o topo.

```java
// Por que ArrayDeque e NÃO java.util.Stack?
// A classe Stack é legada do Java 1.0 (lenta por sincronização antiga e herança falha de Vector).
// A própria documentação oficial do Java recomenda Deque<T> = new ArrayDeque<>()!
Deque<String> fila = new ArrayDeque<>();
fila.offerLast("A");
fila.offerLast("B");
String atendido = fila.pollFirst(); // "A" (FIFO)
```

## 📝 O que fazer
1. **Parte 1 — Fila de Suporte (FIFO)**: Crie `Deque<String> filaChamados = new ArrayDeque<>()` e enfileire com `offerLast`: `"Ticket #101"`, `"Ticket #102"` e `"Ticket #103"`.
2. Atenda os dois primeiros chamados com `pollFirst()`, imprimindo `"Atendido (FIFO): " + chamado` para cada um, e depois imprima quem ficou aguardando na frente com `"Proximo da fila: " + filaChamados.peekFirst()`.
3. **Parte 2 — Pilha de Desfazer / Ctrl+Z (LIFO)**: Crie `Deque<String> pilhaUndo = new ArrayDeque<>()` e empilhe com `push`: `"Digitou Titulo"`, `"Aplicou Negrito"` e `"Inseriu Tabela"`.
4. Desfaça a última ação com `pop()` imprimindo `"Desfeito (LIFO): " + acao` e mostre o estado atual no topo da pilha com `"Topo atual do historico: " + pilhaUndo.peek()`.

## 💡 Dica
`ArrayDeque` não aceita elementos `null` (pois `pollFirst()` e `peekFirst()` usam `null` justamente para sinalizar com segurança que a fila/pilha está vazia!).

## ✅ Resultado esperado
```text
Atendido (FIFO): Ticket #101
Atendido (FIFO): Ticket #102
Proximo da fila: Ticket #103
Desfeito (LIFO): Inseriu Tabela
Topo atual do historico: Aplicou Negrito
```
