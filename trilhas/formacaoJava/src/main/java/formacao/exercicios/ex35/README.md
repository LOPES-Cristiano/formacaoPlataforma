# Exercício 35 — Modularizando com Métodos void e Parâmetros

## 🎯 Objetivo
Extrair tarefas repetitivas do `main` para métodos reutilizáveis com tipo de retorno `void` e múltiplos parâmetros tipados, compreendendo a pilha de chamadas (*Call Stack*).

## 📖 Conceito (Aprenda antes de codar)
Colocar centenas de linhas dentro do `main` rapidamente transforma qualquer sistema em um bloco impossível de dar manutenção. **Métodos** permitem batizar uma ação com um verbo claro (ex.: `exibirCabecalho`, `registrarAuditoria`) e reutilizá-la quantas vezes quiser aplicando o princípio **DRY (*Don't Repeat Yourself* — Não se repita)**.

Por baixo dos panos na JVM, toda vez que um método é chamado, um novo quadro de memória chamado **Stack Frame** é empilhado no topo da *Call Stack* contendo os parâmetros daquela chamada específica. Quando o método termina, esse quadro é destruído instantaneamente e a execução volta para a linha exata de onde foi chamado no `main`!

Quando o objetivo de um método é apenas executar um efeito colateral (como imprimir um log formatado na tela) sem devolver nenhum dado para quem chamou, declaramos seu tipo de retorno como **`void`** (vazio). Como estamos chamando esses métodos diretamente a partir do `public static void main`, marcamos os métodos auxiliares da mesma classe também como `static`:

```java
public class PainelMonitoramento {
    public static void main(String[] args) {
        imprimirAlerta("BANCO_DADOS", 92);
        imprimirAlerta("CACHE_REDIS", 34);
    }

    static void imprimirAlerta(String servico, int usoCpu) {
        System.out.println("[" + servico + "] Uso de CPU: " + usoCpu + "%");
    }
}
```

## 📝 O que fazer
1. Fora do método `main` (mas dentro de `Exercicio35`), crie o método `static void exibirSecao(String titulo)` que imprima `=== ` + `titulo` + ` ===`.
2. Crie o método `static void registrarLog(String nivel, String origem, int codigo)` que imprima `[<nivel>] <origem> (codigo <codigo>)`.
3. No `main`, chame `exibirSecao("Monitor de Servicos")` e depois chame `registrarLog` duas vezes: `("INFO", "Autenticacao", 200)` e `("WARN", "FilaPagamentos", 429)`.

## 💡 Dica
Um erro muito comum de quem está começando é tentar declarar um método **dentro** das chaves do `main`! Em Java, métodos ficam lado a lado dentro das chaves da `class`, nunca um dentro do outro.

## ✅ Resultado esperado
```text
=== Monitor de Servicos ===
[INFO] Autenticacao (codigo 200)
[WARN] FilaPagamentos (codigo 429)
```
