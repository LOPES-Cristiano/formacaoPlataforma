# Exercício 70 — Pilha (LIFO) e Fila (FIFO) na Prática (Histórico Undo/Redo)

## 🎯 Objetivo
Implementar o comportamento LIFO de duas pilhas coordenadas em um histórico de Desfazer/Refazer (*Undo/Redo*) e contrastá-lo com o atendimento FIFO de uma fila.

## 📖 Conceito (Aprenda antes de codar)
Duas disciplinas clássicas governam a ordem de processamento na computação:
- **Pilha (*Stack* — LIFO: *Last-In, First-Out*)**: o último item inserido no topo (`push`) é o primeiro a sair (`pop`). É a estrutura por trás da *Call Stack* do JS, da navegação "Voltar" e do mecanismo **Undo/Redo** de editores! Num editor, desfazer move o estado do topo da `pilhaUndo` para a `pilhaRedo`, e qualquer nova edição limpa a `pilhaRedo`.
- **Fila (*Queue* — FIFO: *First-In, First-Out*)**: o primeiro item que entrou (`push`) é o primeiro a ser atendido (`shift`), garantindo justiça cronológica em filas de impressão, mensagens e webhooks.

```js
// LIFO (Pilha): entra por último, sai primeiro
const pilha = [];
pilha.push("Acao 1");
pilha.push("Acao 2");
console.log(pilha.pop()); // "Acao 2"
```

## 📝 O que fazer
1. Complete a classe `HistoricoEditor` com duas pilhas privadas (`#undo = []` e `#redo = []`): `executar(acao)` empilha em `#undo` e zera `#redo = []`; `desfazer()` desempilha de `#undo`, empilha em `#redo` e retorna a ação (ou `null` se vazia); `refazer()` desempilha de `#redo`, devolve para `#undo` e retorna a ação; `estadoAtual()` retorna `this.#undo.at(-1) ?? "VAZIO"`.
2. Simule no editor: execute `"Digitar Titulo"`, `"Aplicar Negrito"` e `"Inserir Imagem"`; chame `desfazer()` duas vezes, `refazer()` uma vez, e depois `executar("Exportar PDF")` (que deve limpar o redo restante!).
3. Imprima as ações desfeitas/refeitas, o `estadoAtual()` e se ainda há algo para refazer (`podeRefazer()` retornando `this.#redo.length > 0`).
4. Em seguida, crie uma fila FIFO `filaImpressao = []`, enfileire `"Relatorio.pdf"` e `"Contrato.pdf"` (`push`) e processe ambos na ordem de chegada (`shift`).

## 💡 Dica
Não esqueça a regra crucial de todo sistema de *Undo/Redo*: quando o usuário faz `desfazer()` e em seguida executa uma **nova ação** inédita (`executar(...)`), a linha do tempo alternativa que estava em `#redo` precisa ser esvaziada!

## ✅ Resultado esperado
```text
Undo 1: Inserir Imagem
Undo 2: Aplicar Negrito
Redo 1: Aplicar Negrito
Estado no topo: Exportar PDF | Pode refazer: false
Imprimindo FIFO: Relatorio.pdf -> Contrato.pdf
```
