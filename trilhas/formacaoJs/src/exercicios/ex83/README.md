# Exercício 83 — Estrutura Avançada — Implementando um Cache LRU com `Map`

## 🎯 Objetivo
Implementar do zero uma classe `CacheLRU` (*Least Recently Used*) em tempo constante $O(1)$ explorando a ordem garantida de inserção do `Map` nativo.

## 📖 Conceito (Aprenda antes de codar)
Um **Cache LRU (*Least Recently Used*)** armazena um número máximo limitado de itens em memória rápida: quando o cache atinge sua capacidade máxima e um novo item precisa entrar, ele descarta automaticamente o item **menos recentemente utilizado** (aquele que está há mais tempo sem ser lido nem atualizado).

Em muitas linguagens, implementar um LRU em $O(1)$ exige combinar uma Tabela Hash com uma Lista Duplamente Encadeada manual. Em JavaScript, o **`Map` nativo** já faz os dois papéis! Como o `Map` preserva estritamente a ordem de inserção:
- O item **mais antigo** é sempre o primeiro retornado pelo iterador: `mapa.keys().next().value`.
- Ao ler (`get`) ou atualizar (`set`) uma chave já existente, basta fazer `mapa.delete(chave)` seguido de `mapa.set(chave, valor)` para promovê-la instantaneamente ao **final** (posição mais recente)!

```js
// Pegando a chave mais antiga de um Map em O(1):
const chaveMaisAntiga = meuMapa.keys().next().value;
```

## 📝 O que fazer
1. Na classe `CacheLRU`, crie o campo privado `#dados = new Map()` e salve `this.capacidade = capacidade` no `constructor` (validando `capacidade >= 1`).
2. Implemente `get(chave)`: se `!this.#dados.has(chave)`, retorne `undefined`; caso exista, guarde o valor, remova a chave com `.delete(chave)`, reinsira com `.set(chave, valor)` (promovendo para mais recente!) e retorne o valor.
3. Implemente `set(chave, valor)`: se a chave já existir, remova-a antes (`.delete(chave)`); se `this.#dados.size >= this.capacidade`, descubra a chave mais antiga com `this.#dados.keys().next().value` e remova-a; por fim, faça `this.#dados.set(chave, valor)`.
4. Adicione o método `chaves()` retornando `[...this.#dados.keys()]` (do mais antigo ao mais recente) e execute o cenário de teste comprovando que acessar `"p1"` protege `"p1"` e expulsa `"p2"` quando `"p4"` entra!

## 💡 Dica
Atenção ao atualizar uma chave que **já existe** no `set(chave, valor)` quando o cache está cheio: se você verificar `size >= capacidade` *antes* de deletar a chave existente, vai expulsar outro item sem necessidade! Sempre delete a chave repetida primeiro.

## ✅ Resultado esperado
```text
Hit p1: Notebook | Ordem apos promover p1 e inserir p4: p3 -> p1 -> p4
p2 permanece no cache: false | Busca p2: undefined
Mais recente no fim: p4
```
