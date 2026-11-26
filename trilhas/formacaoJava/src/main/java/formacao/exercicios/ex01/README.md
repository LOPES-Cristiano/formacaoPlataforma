# Exercício 01 — Anatomia de um Programa Java (class, main, println, print e printf)

## 🎯 Objetivo
Compreender a estrutura mínima exigida pela JVM para executar um programa Java e dominar as três formas clássicas de saída no console (`println`, `print` e `printf`).

## 📖 Conceito (Aprenda antes de codar)
Quando você executa um arquivo Java, o código não roda diretamente no processador como um binário nativo comum. Primeiro, o compilador (`javac`) traduz seu texto `.java` em **bytecode** (`.class`), uma linguagem intermediária universal. Em seguida, a **JVM (Java Virtual Machine)** carrega a classe pública do arquivo e procura exatamente pelo ponto de entrada `public static void main(String[] args)` para iniciar a pilha de execução (*Call Stack*). O nome da `public class` precisa ser **idêntico** ao nome do arquivo (`Exercicio01.java` -> `public class Exercicio01`), respeitando maiúsculas e minúsculas.

Para enviar texto ao terminal, a classe `System` oferece o fluxo de saída padrão `System.out` com três métodos complementares. O `println` imprime o conteúdo e salta automaticamente para a próxima linha; o `print` mantém o cursor exatamente onde parou, permitindo construir uma única linha em etapas; já o `printf` permite interpolar marcadores como `%s` (texto), `%d` (inteiro), `%.2f` (decimal com 2 casas) e `%n` (quebra de linha multiplataforma).

Ao usar `printf` com casas decimais (`%.2f`), a JVM consulta o idioma do sistema operacional: no Brasil pode sair `2,50` com vírgula, enquanto em servidores Linux em nuvem sai `2.50` com ponto. Passar `Locale.US` como primeiro argumento de `printf` garante saída idêntica e previsível em qualquer máquina do mundo:

```java
import java.util.Locale;

public class BoasVindas {
    public static void main(String[] args) {
        System.out.println("=== Painel do Servidor ===");
        System.out.print("Regiao: Sul");
        System.out.println(" | Nos ativos: 4");
        System.out.printf(Locale.US, "Latencia media: %.2f ms%n", 12.4);
    }
}
```

## 📝 O que fazer
1. Use `System.out.println` para imprimir o cabeçalho `=== Ambiente Java ===`.
2. Combine `System.out.print` e `System.out.println` para montar na mesma linha o texto `Linguagem: Java | Versao LTS: 25`.
3. Use `System.out.printf` com `Locale.US` e o marcador `%.2f` para exibir `Meta diaria: 1.50 horas` (a partir do valor `1.5`), finalizando com `%n`.
4. Imprima a última linha `Status: Pronto para compilar!` com `System.out.println`.

## 💡 Dica
Lembre-se de que `System.out.print` não pula linha nem adiciona espaços sozinho, e que no `printf` o `%n` no final da máscara é o responsável por quebrar a linha antes do próximo `println`. O erro mais comum de iniciantes é esquecer o `%n` no `printf` e ver a linha seguinte grudada na mesma linha!

## ✅ Resultado esperado
```text
=== Ambiente Java ===
Linguagem: Java | Versao LTS: 25
Meta diaria: 1.50 horas
Status: Pronto para compilar!
```
