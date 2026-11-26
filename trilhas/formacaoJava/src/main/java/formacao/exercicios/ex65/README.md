# Exercício 65 — `ArrayList<T>` e Generics — Por Que Usamos `List<Integer>` e Nunca `List<int>`

## 🎯 Objetivo
Dominar listas dinâmicas com `ArrayList<T>`, compreendendo por que *Generics* exigem Classes Wrapper (`Integer`) em vez de primitivos (`int`) e evitando a ambiguidade do método `remove`.

## 📖 Conceito (Aprenda antes de codar)
Arrays tradicionais têm uma limitação severa: seu tamanho é imutável após o `new`. Na vida real, não sabemos quantos clientes vão se cadastrar hoje! Para isso usamos a interface `List<T>` implementada por **`ArrayList<T>`**, que gerencia um array interno capaz de crescer e encolher automaticamente sob demanda.

Mas por que escrevemos `List<Integer>` e **nunca** `List<int>`? Lembra do **Módulo 2 (Classes Wrapper)**? Os *Generics* (`<T>`) do Java trabalham em tempo de execução com referências de objetos (`Object`) por um mecanismo chamado *Type Erasure*. Como tipos primitivos (`int`, `double`, `boolean`) não herdam de `Object`, o compilador proíbe `List<int>`! Graças ao *Autoboxing* e *Unboxing*, fazemos `lista.add(20)` e `int v = lista.get(0)` naturalmente.

```java
// Boa prática de POO (Módulo 4): variável do tipo da interface List!
List<Integer> numeros = new ArrayList<>();
numeros.add(10);
numeros.add(20);

// CUIDADO COM A SOBRECARGA DE remove() EM List<Integer>:
// numeros.remove(20);               -> Tenta apagar o ÍNDICE 20 (IndexOutOfBoundsException!)
numeros.remove(Integer.valueOf(20)); // Apaga o OBJETO/VALOR 20 com segurança!
```

Repare nessa sutileza genial de sobrecarga de métodos (Módulo 4): `List` possui `remove(int index)` e `remove(Object o)`. Em uma `List<Integer>`, passar um `int` literal chama `remove(int index)`; passar `Integer.valueOf(20)` chama `remove(Object o)`!

## 📝 O que fazer
1. Declare `List<Integer> pontuacoes = new ArrayList<>()` e adicione na sequência os valores `10`, `20`, `30` e `40`.
2. Remova o **valor** `20` usando `pontuacoes.remove(Integer.valueOf(20))` e substitua o elemento do índice `0` por `15` usando `pontuacoes.set(0, 15)`.
3. Percorra a lista somando seus elementos (`soma`) e imprima a lista completa, sua quantidade de elementos (`pontuacoes.size()`), se ela contém o número `30` (`pontuacoes.contains(30)`) e a `soma` total.

## 💡 Dica
Diferente do array bruto, todas as coleções do Java (`ArrayList`, `HashSet`, `HashMap`) já sobrescrevem `toString()` de fábrica! Basta concatenar `pontuacoes` direto no `println` para obter `[15, 30, 40]`.

## ✅ Resultado esperado
```text
Pontuacoes atuais: [15, 30, 40]
Quantidade: 3
Contem 30? true
Soma total: 85
```
