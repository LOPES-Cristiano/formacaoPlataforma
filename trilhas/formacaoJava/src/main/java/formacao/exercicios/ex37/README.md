# Exercício 37 — Criando Sua Primeira Classe do Zero (Produto) e Instanciando com new

## 🎯 Objetivo
Dar o salto para a Programação Orientada a Objetos criando o molde de uma classe (`Produto`) e instanciando objetos independentes na Heap com `new`.

## 📖 Conceito (Aprenda antes de codar)
Até agora criamos variáveis soltas (`nomeProduto1`, `precoProduto1`, `nomeProduto2`...). Na **Programação Orientada a Objetos (POO)**, unimos **dados (atributos)** e **comportamentos (métodos)** que pertencem ao mesmo conceito do mundo real dentro de uma **Classe**. Pense na `class` como a **planta arquitetônica** de uma casa: a planta no papel não ocupa terreno, mas a partir dela podemos construir dezenas de casas reais independentes (**Objetos / Instâncias**)!

Quando você executa `Produto p1 = new Produto();`, o operador **`new`** realiza três passos na JVM:
1. Reserva memória fresca na **Heap** para guardar os atributos daquele objeto (inicializados por padrão com `null`, `0`, `0.0` ou `false`).
2. Inicializa a instância.
3. Devolve o **endereço de memória (referência)** para a variável `p1` na **Stack**!

Detalhe prático do Java: um arquivo `.java` só pode ter **uma** classe `public` (com o mesmo nome do arquivo), mas pode ter outras classes auxiliares **sem a palavra `public`** (visibilidade de pacote) logo abaixo no mesmo arquivo — ideal para praticarmos POO de forma 100% autocontida!

```java
public class LojaTeste {
    public static void main(String[] args) {
        Livro l1 = new Livro();
        l1.titulo = "Arquitetura Limpa";
        l1.paginas = 432;
        System.out.println(l1.descrever());
    }
}

class Livro {
    String titulo;
    int paginas;

    String descrever() {
        return titulo + " (" + paginas + " pags)";
    }
}
```

## 📝 O que fazer
1. No mesmo arquivo `Exercicio37.java` (abaixo da chave final de `Exercicio37`), crie `class Produto` (sem `public`) contendo os atributos `String nome;`, `double preco;` e `int estoque;`.
2. Dentro de `Produto`, crie o método `double calcularValorTotalEstoque()` que retorne `preco * estoque`.
3. No `main`, instancie dois objetos distintos com `new Produto()`: o primeiro (`"Teclado Mecanico"`, `250.00`, estoque `4`) e o segundo (`"Mouse Sem Fio"`, `120.00`, estoque `5`).
4. Imprima o nome e o valor em estoque de cada objeto (formatado com `Locale.US` e `%.2f`) provando que cada instância guarda seu próprio estado na Heap.

## 💡 Dica
Note que dentro do método `calcularValorTotalEstoque()` da classe `Produto`, você NÃO usa `static`! Métodos de instância operam diretamente sobre os atributos (`preco` e `estoque`) do objeto específico que recebeu a chamada (`p1.calcularValorTotalEstoque()`).

## ✅ Resultado esperado
```text
Produto 1: Teclado Mecanico | Em estoque: R$ 1000.00
Produto 2: Mouse Sem Fio | Em estoque: R$ 600.00
```
