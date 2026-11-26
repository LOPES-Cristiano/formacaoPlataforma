# Exercício 71 — Dicionários Chave-Valor com `HashMap` (`put`, `getOrDefault` e Frequência)

## 🎯 Objetivo
Utilizar mapas chave-valor (`Map<K, V>`) para contagem eficiente de frequências, leitura segura com `getOrDefault` e iteração sobre `entrySet()`.

## 📖 Conceito (Aprenda antes de codar)
O **`Map<K, V>`** (`HashMap` e `LinkedHashMap`) é uma das estruturas mais importantes da Engenharia de Software: ele associa uma **chave única (`K`)** a um **valor (`V`)**, permitindo buscar ou atualizar qualquer entrada em tempo constante $O(1)$ sem varrer listas inteiras!

Regras essenciais do `Map`:
- `mapa.put(chave, novoValor)`: se a chave não existe, cria o par; se **já existe, sobrescreve** o valor antigo pelo novo!
- `mapa.get(chave)`: retorna o valor associado ou `null` se a chave não existir (cuidado com *Unboxing* de `null` para `int`, que causaria `NullPointerException`!).
- `mapa.getOrDefault(chave, valorPadrao)`: retorna o valor da chave ou `valorPadrao` (ex: `0`) quando ausente. Isso torna o algoritmo clássico de **contagem de frequência** ridiculamente simples em uma linha!

```java
Map<String, Integer> contagem = new LinkedHashMap<>();
for (String item : itens) {
    contagem.put(item, contagem.getOrDefault(item, 0) + 1);
}

// Forma mais eficiente de percorrer chave + valor juntos: entrySet()
for (Map.Entry<String, Integer> entrada : contagem.entrySet()) {
    System.out.println(entrada.getKey() + " -> " + entrada.getValue());
}
```

## 📝 O que fazer
1. Dado `String[] votos = {"Java", "Python", "Java", "Go", "Java", "Python"}`, apure quantos votos cada linguagem recebeu usando `Map<String, Integer> placar = new LinkedHashMap<>()` (para manter a ordem da primeira aparição) e `getOrDefault`.
2. Percorra `placar.entrySet()` imprimindo cada linha no formato `"Linguagem: " + chave + " -> " + qtd + " voto(s)"` e, ao mesmo tempo, descubra qual linguagem teve o maior número de votos.
3. Consulte com segurança os votos de `"Rust"` usando `placar.getOrDefault("Rust", 0)` (sem lançar exceção!) e imprima o resultado e a linguagem vencedora.

## 💡 Dica
Evite percorrer `mapa.keySet()` fazendo `mapa.get(chave)` dentro do laço: isso força o mapa a recalcular o hash de cada chave à toa. `mapa.entrySet()` já entrega o par `(getKey(), getValue())` pronto na mão!

## ✅ Resultado esperado
```text
Linguagem: Java -> 3 voto(s)
Linguagem: Python -> 2 voto(s)
Linguagem: Go -> 1 voto(s)
Votos em Rust: 0
Vencedora: Java (3 votos)
```
