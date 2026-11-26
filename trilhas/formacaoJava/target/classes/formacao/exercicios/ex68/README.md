# Exercício 68 — Coleções de Objetos (`List<Produto>`) — Cadastro, Busca e Filtro

## 🎯 Objetivo
Gerenciar uma coleção tipada de objetos de domínio (`List<Produto>`), implementando cadastro, busca linear por identificador, filtro de reposição e cálculo de patrimônio total.

## 📖 Conceito (Aprenda antes de codar)
Em sistemas comerciais reais, quase toda tela de listagem manipula uma `List<Entidade>` — como `List<Produto>`, `List<Pedido>` ou `List<Funcionario>`. Aqui unimos o encapsulamento que você dominou no **Módulo 4 (POO)** com a flexibilidade do `ArrayList`.

Três operações formam o coração do trabalho com listas de objetos:
1. **Busca por identificador único**: percorrer a lista comparando `p.getCodigo().equals(codigoBuscado)` (lembrete do Módulo 2: sempre `.equals()` para `String`, nunca `==`!) e retornar imediatamente o objeto com `return p;`, ou `return null;` se terminar o laço sem achar.
2. **Filtragem para nova lista**: instanciar uma segunda `List<Produto> filtrados = new ArrayList<>()` e adicionar nela apenas os objetos que cumprem a regra (`p.getEstoque() < 5`).
3. **Agregação de valor derivado**: somar `p.valorEmEstoque()` de cada item para apurar indicadores financeiros.

```java
static Produto buscarPorCodigo(List<Produto> produtos, String codigo) {
    for (Produto p : produtos) {
        if (p.getCodigo().equals(codigo)) {
            return p; // Encontrou: retorna a referência do objeto!
        }
    }
    return null; // Percorreu tudo e não achou
}
```

## 📝 O que fazer
1. Cadastre na `List<Produto> catalogo` exatamente estes 4 produtos: `("P01", "Teclado Mecanico", 250.00, 12)`, `("P02", "Mouse Gamer", 140.00, 3)`, `("P03", "Monitor 27", 1350.00, 2)` e `("P04", "Headset USB", 190.00, 8)`.
2. Implemente o método `static Produto buscarPorCodigo(List<Produto> catalogo, String codigo)` e consulte `"P03"` e `"P99"`, imprimindo o nome do encontrado e `"Nao encontrado"` quando vier `null`.
3. Filtre os nomes (ou produtos) com `estoque < 5` para descobrir quais exigem reposição urgente (`[Mouse Gamer, Monitor 27]`).
4. Calcule a soma de `valorTotalEstoque()` de todos os 4 produtos e imprima com `Locale.US`.

## 💡 Dica
Sempre verifique `if (encontrado != null)` antes de chamar `encontrado.getNome()`, evitando `NullPointerException` quando o código pesquisado não existir no catálogo!

## ✅ Resultado esperado
```text
Busca P03: Monitor 27
Busca P99: Nao encontrado
Reposicao urgente (< 5 un.): [Mouse Gamer, Monitor 27]
Patrimonio total em estoque: R$ 7640.00
```
