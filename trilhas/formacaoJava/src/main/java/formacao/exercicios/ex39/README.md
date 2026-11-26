# Exercício 39 — Pegadinha #9 (Caça-Bug) — Referências na Heap (Duas Variáveis Apontando para o Mesmo Objeto)

## 🎯 Objetivo
Desvendar e corrigir o bug de *aliasing* (apelido de referência), em que atribuir `objB = objA` faz duas variáveis alterarem o mesmo objeto físico na Heap.

## 📖 Conceito (Aprenda antes de codar)
Com primitivos, `int a = 10; int b = a; b = 99;` mantém `a` intacto valendo `10`, porque os bits foram duplicados na Stack. Com objetos, a história muda radicalmente! Quando alguém escreve `ConfigServidor homolog = prod;`, **NENHUM objeto novo é criado na Heap**! Apenas o endereço de memória guardado em `prod` (digamos, `@50A0`) é copiado para a variável `homolog`.

Agora você tem **dois controles remotos apontando para a mesma televisão na sala** (*aliasing*). Quando o desenvolvedor faz `homolog.modoDebug = true;`, ele acha que só mexeu na homologação, mas como `prod` aponta para o mesmo endereço `@50A0`, **o servidor de Produção acaba de entrar em modo Debug ao vivo**!

Para criar uma cópia verdadeiramente independente de um objeto mutável, precisamos alocar uma **nova instância na Heap com `new`**, copiando seus dados (por exemplo, usando um **construtor de cópia** `ConfigServidor(ConfigServidor original)` ou um método `copiar()`):

```java
class Documento {
    String status;

    Documento(String status) {
        this.status = status;
    }

    // Construtor de copia: cria um NOVO objeto independente na Heap!
    Documento(Documento outro) {
        this.status = outro.status;
    }
}
```

## 📝 O que fazer
1. Observe o bug em `Exercicio39.java`: `Configuracao homologacao = producao;` faz ambas apontarem para o mesmo objeto na Heap, corrompendo `producao` para `Homologacao` e `debug=true`!
2. Adicione na classe `Configuracao` um construtor de cópia `Configuracao(Configuracao original)` (ou método `copiar()`) que crie uma instância independente copiando `ambiente`, `porta` e `modoDebug`.
3. No `main`, troque `Configuracao homologacao = producao;` por `new Configuracao(producao)` para que alterar `homologacao` mantenha `producao` 100% intacta!

## 💡 Dica
Sempre que vir `Objeto b = a;` sem a palavra `new` (ou sem um método fábrica que chame `new` por dentro), acenda um alerta mental: `a == b` será `true` e qualquer mutação feita por `b` refletirá instantaneamente em `a`!

## ✅ Resultado esperado
```text
Servidor 1: Producao | Porta: 8080 | Debug: false
Servidor 2: Homologacao | Porta: 8081 | Debug: true
```
