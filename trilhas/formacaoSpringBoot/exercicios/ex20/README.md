# Exercício 20 — Filtros Dinâmicos Compostos (Estilo JPA *Specifications*)

## 🎯 Objetivo
Compor filtros opcionais de busca usando predicados funcionais encadeáveis (`Predicate.and`), reproduzindo o padrão `Specification<T>` do Spring Data JPA sem explosão de `if/else`.

## 📖 Conceito (Aprenda antes de codar)
Em uma tela de catálogo (`GET /produtos?categoria=PERIFERICOS&precoMax=400&termo=sem fio&apenasAtivos=true`), todos os parâmetros são **opcionais**. Se você tentar criar métodos derivados no `JpaRepository` para cada combinação possível de 4 filtros, precisará de $2^4 = 16$ métodos diferentes!

No **Spring Data JPA**, resolvemos isso estendendo `JpaSpecificationExecutor<Produto>` e compondo pequenas funções `Specification<Produto>`:

```java
Specification<Produto> spec = Specification.where(ProdutoSpecs.comCategoria(filtro.categoria()))
    .and(ProdutoSpecs.comPrecoMaximo(filtro.precoMax()))
    .and(ProdutoSpecs.contendoTermo(filtro.termo()))
    .and(ProdutoSpecs.apenasAtivos(filtro.apenasAtivos()));

return produtoRepository.findAll(spec, pageable);
```

O segredo de cada método *Spec* é simples e elegante: se o filtro veio `null` (ou vazio), ele retorna um predicado neutro (`p -> true`, que não restringe nada); se veio preenchido, retorna a regra específica!

## 📝 O que fazer
1. Implemente os 4 métodos estáticos em `ProdutoSpecs`: cada um deve retornar `p -> true` quando o parâmetro for `null` (ou `isBlank()` no caso de `String`).
2. Quando preenchidos: `comCategoria` compara `p.categoria().equalsIgnoreCase(categoria.trim())`; `comPrecoMaximo` verifica `p.preco().compareTo(precoMax) <= 0`; `contendoTermo` verifica se `p.nome().toLowerCase().contains(termo.trim().toLowerCase())`; e `apenasAtivos` filtra `p.ativo()` quando `Boolean.TRUE.equals(somenteAtivos)`.
3. Em `CatalogoBuscaService.buscar(List<ItemCatalogo> base, FiltroBusca filtro)`, combine as 4 especificações usando `.and(...)` e retorne a lista dos nomes (`ItemCatalogo::nome`) filtrados.

## 💡 Dica
`Predicate<T>` do pacote `java.util.function` possui nativamente os métodos `.and(...)`, `.or(...)` e `.negate()`, exatamente igual à interface `Specification<T>` do Spring! **Erro clássico de produção em Spring Boot:** concatenar Strings de SQL manualmente (`"SELECT * FROM produto WHERE nome LIKE '%" + termo + "%'"`) para fazer busca dinâmica — isso abre brecha direta para **SQL Injection**!

## ✅ Resultado esperado
```text
Busca 1 (Perifericos <= 400 ativos): [Teclado Mecanico, Mouse Sem Fio]
Busca 2 (Termo 'monitor' qualquer status): [Monitor Ultrawide, Monitor Antigo VGA]
Busca 3 (Sem filtros, apenas ativos): [Teclado Mecanico, Mouse Sem Fio, Headset Studio Pro, Monitor Ultrawide, Cadeira Gamer]
```
