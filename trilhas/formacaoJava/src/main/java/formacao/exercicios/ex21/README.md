# Exercício 21 — Pegadinha #6 (Caça-Bug) — String Pool ("Java" == new String("Java")) e Comparação Anti-NPE ("ADMIN".equals(perfil))

## 🎯 Objetivo
Evitar falhas de autenticação causadas pelo `==` em `String` fora da *String Pool* e aplicar o idioma defensivo `"CONSTANTE".equals(variavel)` contra `NullPointerException`.

## 📖 Conceito (Aprenda antes de codar)
Assim como o `Integer` tem cache, a JVM mantém na Heap uma área especial chamada **String Pool (Pool de Constantes de String)**. Quando você escreve o literal `"Java"` duas vezes no código-fonte, o compilador aponta ambas as variáveis para a **mesma instância compartilhada** no Pool — fazendo `"Java" == "Java"` dar `true` e enganando quem está aprendendo! Porém, textos lidos do teclado (`Scanner`), vindos de JSON/banco de dados ou criados com `new String("Java")` moram **fora do Pool**, em endereços novos na Heap. Aí `entrada == "Java"` dá **`false`**, mesmo com letras idênticas!

Já na hora de corrigir para `.equals()`, surge uma segunda armadilha: e se a variável `perfil` vier `null` (por exemplo, um usuário visitante não autenticado)? Se você escrever `perfil.equals("ADMIN")`, tentar chamar um método sobre `null` explode um `NullPointerException`!

O padrão defensivo consagrado pela comunidade Java é inverter a ordem e chamar o `.equals()` **a partir da constante literal**: **`"ADMIN".equals(perfil)`**. Como a literal `"ADMIN"` jamais será `null`, ela executa seu método com total segurança e, ao ver que `perfil` é `null`, devolve pacificamente `false` sem quebrar o sistema!

```java
public class ValidadorLogin {
    public static void main(String[] args) {
        String tokenRecebido = new String("SECRETO"); // Objeto novo fora do String Pool
        String cupomOpcional = null;

        System.out.println("Token valido: " + "SECRETO".equals(tokenRecebido)); // true!
        System.out.println("Cupom VIP: " + "VIP10".equals(cupomOpcional));      // false (sem NPE!)
    }
}
```

## 📝 O que fazer
1. No código inicial de `Exercicio21.java`, repare nos dois bugs: `linguagemRecebida == "Java"` falha porque `new String("Java")` está fora da *String Pool*, e `perfilVisitante.equals("ADMIN")` lança `NullPointerException` porque `perfilVisitante` é `null`!
2. Corrija `linguagemValida` usando `"Java".equals(linguagemRecebida)`.
3. Corrija `acessoAdmin` invertendo a chamada para o padrão anti-NPE `"ADMIN".equals(perfilVisitante)` e confira a saída.

## 💡 Dica
Para comparações que ignoram diferença entre maiúsculas e minúsculas (ex.: aceitar `"java"`, `"JAVA"` ou `"Java"`), o mesmo truque anti-NPE funciona perfeitamente com `"Java".equalsIgnoreCase(entrada)`!

## ✅ Resultado esperado
```text
Linguagem reconhecida: true
Visitante eh ADMIN: false
```
