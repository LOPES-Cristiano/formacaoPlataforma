# Exercício 44 — Composição de Objetos ("Tem-Um": Pedido, Cliente e Endereco)

## 🎯 Objetivo
Conectar múltiplos objetos coesos através da relação de Composição (*Tem-Um*), evitando classes gigantes e aplicando delegação limpa.

## 📖 Conceito (Aprenda antes de codar)
Um erro comum ao modelar sistemas maiores é jogar 30 atributos dentro de uma única classe `Pedido` (`nomeCliente`, `cpfCliente`, `ruaEntrega`, `cidadeEntrega`, `ufEntrega`...). Na orientação a objetos profissional, quebramos responsabilidades em classes pequenas e especializadas conectadas por **Composição (relação "Tem-Um" / *Has-A*)**:
- Um `Endereco` cuida apenas de cidade e UF.
- Um `Cliente` **tem um** `Endereco`.
- Um `Pedido` **tem um** `Cliente` e os dados comerciais da compra!

Além de organizar a memória em objetos coesos na Heap e permitir reaproveitar `Endereco` em `Fornecedor`, `Filial` e `Transportadora`, podemos aplicar a **Lei de Demeter (Princípio do Menor Conhecimento)**: em vez de obrigar o `main` a fazer "correntes de pontos" frágeis como `pedido.getCliente().getEndereco().formatar()`, o próprio `Pedido` oferece um método de alto nível `gerarEtiquetaEnvio()` que delega internamente para seus colaboradores!

```java
class Motor {
    private final int cavalos;
    Motor(int cavalos) { this.cavalos = cavalos; }
    int getCavalos() { return cavalos; }
}

class Veiculo {
    private final String modelo;
    private final Motor motor; // Veiculo TEM-UM Motor (Composicao!)

    Veiculo(String modelo, Motor motor) {
        this.modelo = modelo;
        this.motor = motor;
    }

    String fichaTecnica() {
        return modelo + " (" + motor.getCavalos() + " cv)";
    }
}
```

## 📝 O que fazer
1. Crie `class Endereco` com `private final String cidade`, `private final String uf`, construtor e `String formatarLocal()` retornando `cidade + "/" + uf`.
2. Crie `class Cliente` com `private final String nome`, `private final Endereco endereco`, construtor e métodos `getNome()` e `obterDestino()` (delegando para `endereco.formatarLocal()`).
3. Crie `class Pedido` com `private final int codigo`, `private final Cliente cliente`, `private final double valorTotal`, construtor e método `gerarEtiqueta()` formatando com `String.format(Locale.US, ...)`.
4. No `main`, monte o grafo de objetos (`Endereco("Curitiba", "PR")` -> `Cliente("Beatriz", endereco)` -> `Pedido(904, cliente, 349.90)`) e imprima a etiqueta gerada.

## 💡 Dica
Valide nos construtores de `Cliente` e `Pedido` (ou garanta com `Objects.requireNonNull`) que o objeto composto recebido não é `null`. Assim você evita `NullPointerException` tardios na hora de gerar etiquetas ou relatórios!

## ✅ Resultado esperado
```text
Pedido #904 | Destinatario: Beatriz
Destino de entrega: Curitiba/PR | Valor: R$ 349.90
```
