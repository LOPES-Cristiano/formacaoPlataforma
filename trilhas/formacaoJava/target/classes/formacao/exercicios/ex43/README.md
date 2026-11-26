# Exercício 43 — Membros da Classe (static) vs Membros da Instância

## 🎯 Objetivo
Diferenciar na memória atributos que pertencem a cada objeto individual (instância) de atributos e métodos compartilhados pela classe inteira (`static`).

## 📖 Conceito (Aprenda antes de codar)
Você usa a palavra `static` desde o `public static void main` no Exercício 01, mas agora chegou a hora de entender exatamente o que ela faz na arquitetura da JVM!
- **Membros de Instância (sem `static`)**: pertencem a **cada objeto individual** criado com `new`. Se você instanciar 100 chamados de suporte, existirão 100 cópias independentes de `this.assunto` e `this.protocolo` na Heap.
- **Membros da Classe (com `static`)**: pertencem à **própria Classe como um todo**, existindo em **uma única cópia compartilhada** carregada pela JVM, independentemente de existirem zero, três ou um milhão de objetos criados!

Isso torna atributos `private static` perfeitos para contadores globais, geradores sequenciais de IDs em memória e constantes da classe (`public static final`). E explica uma regra famosa do compilador: **um método `static` não pode usar `this` nem acessar atributos de instância diretamente**, porque ele é chamado na classe (`ChamadoSuporte.getTotalAbertos()`) sem estar amarrado a nenhum objeto específico!

```java
class SenhaAtendimento {
    private static int contadorGlobal = 0; // Unico para toda a classe!
    private final int numero;              // Exclusivo de cada objeto!

    public SenhaAtendimento() {
        this.numero = ++contadorGlobal;
    }

    public int getNumero() { return numero; }
    public static int getTotalEmitidas() { return contadorGlobal; }
}
```

## 📝 O que fazer
1. Crie `class ChamadoSuporte` com membros da classe `private static int sequencialProtocolo = 1000;` e `private static int totalAbertos = 0;`.
2. Adicione os membros de instância `private final int protocolo;` e `private final String assunto;`.
3. No construtor `ChamadoSuporte(String assunto)`, incremente `sequencialProtocolo` (`++sequencialProtocolo`) atribuindo a `this.protocolo`, incremente `totalAbertos++` e salve `this.assunto`.
4. Exponha `String resumo()` na instância (`"#" + protocolo + " - " + assunto`) e `public static int getTotalAbertos()` na classe. No `main`, abra 3 chamados e imprima cada resumo seguido do total consultado direto pela classe `ChamadoSuporte.getTotalAbertos()`.

## 💡 Dica
Sempre acesse métodos e constantes estáticas usando o **nome da Classe** (`ChamadoSuporte.getTotalAbertos()`), nunca por meio de uma variável de instância (`c1.getTotalAbertos()`). Embora o Java deixe compilar pela instância, isso confunde quem lê o código achando que o valor é individual de `c1`!

## ✅ Resultado esperado
```text
Chamado: #1001 - Erro no login
Chamado: #1002 - Lentidao no relatorio
Chamado: #1003 - Duvida sobre nota fiscal
Total global na classe: 3
```
