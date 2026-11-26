# Exercício 33 — Switch Expressions Retornando Valores Diretamente

## 🎯 Objetivo
Utilizar *Switch Expressions* do Java moderno para atribuir valores diretamente a variáveis `final`, garantindo exaustividade em tempo de compilação e usando `yield` em blocos.

## 📖 Conceito (Aprenda antes de codar)
Na aula anterior, o `switch` com `->` já eliminou o *fall-through*, mas repare que ainda tivemos de declarar `String nomePlano;` vazia antes do `switch` e repetir `nomePlano = ...` em cada linha. No Java 25, o `switch` vai um passo além e funciona como uma **Switch Expression**: ele próprio **retorna o valor diretamente para a variável** (`final double tarifa = switch (regiao) { ... };`)!

Usar `switch` como expressão traz duas garantias poderosas do compilador:
1. **Exaustividade obrigatória**: o código **só compila** se absolutamente todos os caminhos possíveis devolverem um valor (é impossível esquecer um ramo sem retorno, por isso o `default` é exigido quando usamos `String` ou `int`).
2. **Palavra-chave `yield`**: quando um caso específico precisa fazer um cálculo intermediário de duas ou mais linhas antes de devolver o valor, você abre chaves `{ ... }` após `->` e entrega o resultado final do bloco usando **`yield valor;`**!

```java
public class CalculadoraIcms {
    public static void main(String[] args) {
        String uf = "AM";
        double valorBase = 1000.0;

        final double imposto = switch (uf) {
            case "SP", "RJ" -> valorBase * 0.18;
            case "PR", "SC", "RS" -> valorBase * 0.17;
            case "AM" -> {
                double incentivoZonaFranca = 0.07; // Calculo local dentro do bloco!
                yield valorBase * incentivoZonaFranca;
            }
            default -> valorBase * 0.12;
        }; // Ponto e virgula obrigatorio no fim da atribuicao!

        System.out.println("ICMS calculado: R$ " + imposto);
    }
}
```

## 📝 O que fazer
1. Dado `String regiaoDestino = "NORTE";` e `double pesoKg = 10.0;`, atribua `final double custoFrete = switch (regiaoDestino) { ... };`.
2. Configure os casos da expressão: `"SUDESTE" -> pesoKg * 2.50`, `"SUL", "CENTRO-OESTE" -> pesoKg * 3.20`, e `"NORDESTE" -> pesoKg * 4.00`.
3. Para `"NORTE"`, abra um bloco `{ ... }` que some `pesoKg * 4.50` com uma `double taxaFluvial = 15.00;` e devolva o resultado usando `yield` (e inclua `default -> pesoKg * 5.00;`).
4. Use outra *Switch Expression* concisa para definir `final int prazoDias` (`"SUDESTE" -> 2`, `"SUL", "CENTRO-OESTE" -> 4`, `"NORDESTE" -> 6`, `"NORTE" -> 8`, `default -> 10`) e imprima o resultado formatado com `Locale.US`.

## 💡 Dica
Como uma *Switch Expression* faz parte de uma instrução de atribuição (`final double x = switch (...) { ... };`), não esqueça o ponto e vírgula `;` logo depois da chave de fechamento `}`! E lembre-se: dentro de `{ ... }` em uma Switch Expression usa-se `yield`, não `return` (`return` encerraria o método `main` inteiro!).

## ✅ Resultado esperado
```text
Regiao: NORTE | Prazo estimado: 8 dias
Frete calculado: R$ 60.00
```
