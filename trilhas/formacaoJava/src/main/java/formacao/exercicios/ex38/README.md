# Exercício 38 — Construtores, Palavra-Chave this e Sobrecarga de Construtores

## 🎯 Objetivo
Garantir que todo objeto já nasça completo usando Construtores, resolver sombreamento de nomes com `this` e encadear construtores sobrecarregados com `this(...)`.

## 📖 Conceito (Aprenda antes de codar)
Na aula anterior, criamos `new Produto()` vazio e preenchemos linha por linha depois. E se alguém esquecesse de preencher `p1.nome`? O objeto nasceria incompleto com `nome == null`! Para impedir objetos "pela metade", usamos **Construtores**: blocos especiais que têm **exatamente o mesmo nome da classe**, **não possuem tipo de retorno** (nem `void`!) e são executados obrigatoriamente no ato do `new`.

Dentro de um construtor como `Curso(String titulo, int cargaHoraria)`, os parâmetros na Stack costumam ter o mesmo nome dos atributos na Heap. Se você escrever `titulo = titulo;`, o parâmetro apenas atribui valor a si mesmo e o atributo do objeto continua `null` (*shadowing* / sombreamento)! Usamos a referência **`this.titulo = titulo;`** para deixar cristalino: *"pegue o parâmetro `titulo` e grave no atributo `titulo` **deste objeto atual (`this`)** na Heap"*.

Assim como métodos, construtores aceitam **sobrecarga**! E para não repetir atribuições entre dois construtores, um construtor menor pode delegar para o construtor principal na sua primeira linha usando **`this(...)`**:

```java
class Servidor {
    String host;
    int porta;

    Servidor(String host, int porta) {
        this.host = host;
        this.porta = porta;
    }

    Servidor(String host) {
        this(host, 8080); // Delega para o construtor completo definindo porta padrao 8080!
    }
}
```

## 📝 O que fazer
1. Crie a classe auxiliar `Curso` com os atributos `String titulo`, `int cargaHoraria` e `String nivel`.
2. Crie o construtor principal `Curso(String titulo, int cargaHoraria, String nivel)` atribuindo os três campos com `this.`.
3. Crie um construtor sobrecarregado `Curso(String titulo, int cargaHoraria)` que delegue para o construtor principal via `this(titulo, cargaHoraria, "Iniciante");` e adicione um método `String formatar()` retornando `titulo + " (" + cargaHoraria + "h - " + nivel + ")"`.
4. No `main`, instancie um curso usando o construtor de 2 argumentos (`"Fundamentos Java 25"`, `40`) e outro usando o de 3 argumentos (`"Arquitetura de Microsservicos"`, `60`, `"Avancado"`), imprimindo `formatar()` de ambos.

## 💡 Dica
Regra importante do compilador: o Java só cria o construtor vazio invisível `Curso()` quando você não escreve NENHUM construtor. A partir do momento em que você cria `Curso(String, int)`, tentar chamar `new Curso()` sem argumentos vira erro de compilação — obrigando quem usa sua classe a passar os dados essenciais!

## ✅ Resultado esperado
```text
Curso 1: Fundamentos Java 25 (40h - Iniciante)
Curso 2: Arquitetura de Microsservicos (60h - Avancado)
```
