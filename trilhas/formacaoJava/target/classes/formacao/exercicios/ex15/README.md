# Exercício 15 — Conhecendo as 8 Classes Wrapper (Byte a Boolean)

## 🎯 Objetivo
Mapear cada um dos 8 tipos primitivos para sua respectiva classe Wrapper na Heap e compreender quando usar um Wrapper (como representar ausência de valor com `null`).

## 📖 Conceito (Aprenda antes de codar)
Para cada um dos 8 tipos primitivos do Java (que vivem como valores brutos na Stack), existe uma classe "empacotadora" equivalente no pacote `java.lang`, chamada de **Wrapper** (que vive como um objeto completo na **Heap**). Em 6 casos, o nome é idêntico mudando apenas a primeira letra para maiúscula; apenas **dois mudam o nome por extenso** (`int -> Integer` e `char -> Character`):
- `byte` -> `Byte` | `short` -> `Short` | `int` -> **`Integer`** | `long` -> `Long`
- `float` -> `Float` | `double` -> `Double` | `char` -> **`Character`** | `boolean` -> `Boolean`

Por que o Java precisa de duas versões para cada tipo? Existem dois motivos fundamentais no dia a dia:
1. **Representar ausência de informação (`null`)**: um `int quantidadeFilhos` primitivo **jamais** pode ser `null` (seu valor padrão é `0`). Mas num formulário cadastral, "0 filhos" é muito diferente de "campo ainda não preenchido pelo cliente"! Um `Integer quantidadeFilhos = null;` modela essa ausência perfeitamente no banco de dados e em JSONs.
2. **Coleções Genéricas (*Generics*)**: estruturas como `List<T>` e `Map<K, V>` só trabalham com referências de objetos (`List<Integer>` compila; `List<int>` é erro de sintaxe!).

No Java 25, **nunca** instancie Wrappers com `new Integer(10)` (esse construtor foi marcado como obsoleto para remoção desde o Java 9!). Use sempre `Tipo.valueOf(...)` ou atribuição direta:

```java
public class CadastroOpcional {
    public static void main(String[] args) {
        Integer idadeConfirmada = Integer.valueOf(29);
        Character genero = Character.valueOf('F');
        Double salarioDeclarado = null; // Cliente optou por nao informar!

        System.out.println("Idade: " + idadeConfirmada + " | Genero: " + genero);
        System.out.println("Salario informado: " + salarioDeclarado);
    }
}
```

## 📝 O que fazer
1. Crie `Byte ddd = Byte.valueOf((byte) 11);` e `Short ramal = Short.valueOf((short) 402);`.
2. Crie `Integer dependentes = Integer.valueOf(2);` e `Long protocolo = Long.valueOf(9_000_000_001L);`.
3. Crie `Float versaoApp = Float.valueOf(2.5f);`, `Double rendaOpcional = null;`, `Character nivelVip = Character.valueOf('S');` e `Boolean ativo = Boolean.valueOf(true);`.
4. Imprima as 4 linhas de resumo exatamente como especificado no resultado esperado.

## 💡 Dica
Preste atenção nos dois nomes que não são apenas a inicial maiúscula: `Integer` (não existe `Int`) e `Character` (não existe `Char`). Além disso, lembre-se de nunca usar `new Integer(...)` em Java moderno — no Java 25 isso gera alerta severo de remoção futura!

## ✅ Resultado esperado
```text
Contato: DDD 11 | Ramal 402
Dependentes: 2 | Protocolo: 9000000001
App v2.5 | Renda opcional: null
VIP: S | Ativo: true
```
