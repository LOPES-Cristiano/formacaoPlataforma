# Exercício 36 — Métodos com return, Escopo Local e Sobrecarga (Overloading)

## 🎯 Objetivo
Criar métodos puros que devolvem valores calculados com `return`, entender a passagem de primitivos por cópia e aplicar Sobrecarga de Métodos (*Overloading*).

## 📖 Conceito (Aprenda antes de codar)
Na arquitetura de software moderna, preferimos métodos que **recebem dados, calculam e devolvem o resultado com `return`** em vez de métodos que já saem imprimindo tudo no console. Isso torna a lógica testável e reaproveitável em APIs web, relatórios PDF ou bancos de dados! Assim que a linha `return valor;` é atingida, o método encerra imediatamente e entrega o resultado (do tipo declarado na assinatura) de volta ao chamador.

Outro recurso elegante do Java é a **Sobrecarga de Métodos (*Method Overloading*)**: você pode ter **dois ou mais métodos com exatamente o mesmo nome** na mesma classe, desde que tenham **listas de parâmetros diferentes** (quantidade ou tipos diferentes). O compilador escolhe qual versão chamar em tempo de compilação olhando os argumentos passados!

Lembre-se também do **escopo local e passagem por valor**: variáveis declaradas dentro de um método só existem ali dentro, e quando passamos um primitivo (`int`, `double`) como argumento, o método recebe apenas uma **cópia independente** do número na sua própria Stack Frame:

```java
public class CalculadoraFreteSimples {
    public static void main(String[] args) {
        System.out.println(cotar(10.0));        // Chama a versao de 1 parametro
        System.out.println(cotar(10.0, 15.0));  // Chama a versao sobrecarregada de 2 parametros!
    }

    static double cotar(double pesoKg) {
        return pesoKg * 4.0;
    }

    static double cotar(double pesoKg, double seguroExtra) {
        return cotar(pesoKg) + seguroExtra; // Reaproveita a primeira versao!
    }
}
```

## 📝 O que fazer
1. Crie o método `static double calcularTotal(double precoUnitario, int quantidade)` retornando `precoUnitario * quantidade`.
2. Sobrecarregue criando uma segunda versão `static double calcularTotal(double precoUnitario, int quantidade, double percentualDesconto)` que calcule o bruto (reaproveitando o primeiro método!) e aplique o desconto (`bruto * (1.0 - percentualDesconto / 100.0)`).
3. No `main`, chame a primeira versão para `(50.0, 3)` e a versão sobrecarregada para `(50.0, 3, 10.0)`, imprimindo os resultados com `printf(Locale.US, ...)`.

## 💡 Dica
Para sobrecarregar um método em Java, não basta mudar apenas o tipo de retorno (ex.: um retornando `int` e outro `double` com os mesmos parâmetros não compila!). O que diferencia métodos sobrecarregados é obrigatoriamente o nome + tipos/quantidade dos parâmetros.

## ✅ Resultado esperado
```text
Total padrao: R$ 150.00
Total promocional (10% off): R$ 135.00
```
