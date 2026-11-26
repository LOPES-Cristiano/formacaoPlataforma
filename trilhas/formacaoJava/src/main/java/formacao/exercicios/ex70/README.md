# Exercício 70 — Conjuntos sem Duplicatas (`HashSet` e `LinkedHashSet`)

## 🎯 Objetivo
Eliminar duplicatas automaticamente usando `Set`, distinguindo `HashSet` de `LinkedHashSet` e compreendendo o papel indispensável de `equals` e `hashCode` em objetos.

## 📖 Conceito (Aprenda antes de codar)
Diferente de `List` (que aceita itens repetidos e busca em tempo linear $O(n)$), a interface **`Set<T>`** modela um conjunto matemático: **nenhum elemento duplicado entra** e o método `.contains(x)` descobre instantaneamente em tempo constante $O(1)$ se o item existe!

Duas implementações cobrem 95% dos casos:
- **`HashSet<T>`**: máxima velocidade, mas **não garante ordem** (os itens parecem embaralhados conforme seus códigos de espalhamento).
- **`LinkedHashSet<T>`**: quase tão rápido quanto o `HashSet`, mas mantém uma lista duplamente encadeada interna que **preserva a exata ordem da primeira inserção** de cada elemento único!

E atenção à conexão vital com o **Módulo 4 (POO)**: como o `Set` sabe que duas instâncias de `CredencialAcesso` representam o mesmo crachá? Primeiro ele calcula o balde pelo **`hashCode()`** e depois confirma a igualdade pelo **`equals()`**! Se a sua classe não sobrescrever ambos os métodos, cada `new CredencialAcesso("BADGE-01", ...)` terá um endereço de memória diferente e o `Set` aceitará duplicatas silenciosamente!

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;
    if (!(o instanceof CredencialAcesso outra)) return false;
    return Objects.equals(this.codigo, outra.codigo);
}

@Override
public int hashCode() {
    return Objects.hash(this.codigo);
}
```

## 📝 O que fazer
1. Dado o array `String[] inscricoes = {"ana@dev.com", "bruno@dev.com", "ana@dev.com", "carla@dev.com", "bruno@dev.com", "diego@dev.com"}`, adicione todos os e-mails em um `Set<String> emailsUnicos = new LinkedHashSet<>()` para remover duplicatas preservando a ordem de chegada.
2. Imprima os e-mails únicos, quantos sobraram e o resultado de `emailsUnicos.contains("carla@dev.com")`.
3. Na classe interna `CredencialAcesso`, sobrescreva `equals` e `hashCode` considerando **apenas** o atributo `codigo` (`Objects.equals` / `Objects.hash`).
4. Insira em um `Set<CredencialAcesso>` (usando `LinkedHashSet`) as credenciais `("BADGE-01", "Ana")`, `("BADGE-02", "Bruno")` e `("BADGE-01", "Ana Segunda Via")` e imprima a quantidade de crachás aceitos (`2`).

## 💡 Dica
O método `.add(elemento)` de qualquer `Set` retorna `true` quando o item era inédito e foi inserido, ou `false` quando já existia no conjunto e foi ignorado!

## ✅ Resultado esperado
```text
Emails unicos (ordem preservada): [ana@dev.com, bruno@dev.com, carla@dev.com, diego@dev.com]
Total de emails unicos: 4
carla@dev.com inscrita? true
Credenciais unicas aceitas: 2
```
