# Exercício 59 — Cache LRU Simples

## 🎯 Objetivo
Implementar um cache Least Recently Used (LRU) usando a ordem de inserção garantida do `Map`.

## 📝 O que fazer
Abra o arquivo `exercicio59.js` e complete os `// TODO:`:
- Crie a classe `LRUCache(capacidade)` usando um `Map` interno.
- Implemente `get(chave)`: se existir, mova a entrada para o final do `Map` (mais recente) e retorne o valor; senão retorne `null`.
- Implemente `set(chave, valor)`: atualize a recência e, se exceder `capacidade`, remova a chave mais antiga (`map.keys().next().value`).

## ✅ Resultado esperado
```text
get('a'): 1
Chaves após inserir 'd' (capacidade 3): [ 'c', 'a', 'd' ]
get('b') (expulso): null
```
