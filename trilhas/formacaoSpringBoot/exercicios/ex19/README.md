# Exercício 19 — Paginação Estruturada (`Page<T>`, `page`, `size`, `totalElements`, `totalPages`)

## 🎯 Objetivo
Implementar paginação segura com cálculo de *offset*, metadados completos (`totalElements`, `totalPages`, `hasNext`) e teto máximo de `size`, espelhando `Pageable` e `Page<T>` do Spring Data.

## 📖 Conceito (Aprenda antes de codar)
Fazer `return pedidoRepository.findAll();` em um `@GetMapping("/pedidos")` funciona no seu computador com 10 registros, mas derruba o pod em produção com `OutOfMemoryError` quando a tabela chega a 800 mil linhas!

No **Spring Boot**, todo endpoint de listagem usa `Pageable` e devolve `Page<T>` (ou `PagedModel`):

```java
@GetMapping("/pedidos")
public Page<PedidoResponse> listar(@PageableDefault(size = 10, sort = "id") Pageable pageable) {
    return pedidoRepository.findAll(pageable).map(pedidoMapper::toResponse);
}
// No SQL, o Spring traduz para: SELECT ... LIMIT :size OFFSET (:page * :size) + SELECT COUNT(*)
```

Além de fatiar os itens (`content`), uma resposta paginada profissional entrega metadados essenciais para o frontend desenhar a barra de páginas (`page` iniciando em `0`, `size` limitado por um teto máximo como `50`, `totalElements`, `totalPages` arredondado para cima e `hasNext`).

## 📝 O que fazer
1. Em `Paginador.paginar(List<T> baseCompleta, int page, int size)`: se `page < 0` ou `size <= 0`, lance `IllegalArgumentException("Parametros page e size invalidos")`.
2. Aplique o teto de segurança `int tamanhoReal = Math.min(size, 50);` (impedindo que um cliente peça `size=999999`). Calcule `long totalElements = baseCompleta.size()` e `int totalPages = baseCompleta.isEmpty() ? 0 : Math.ceilDiv(baseCompleta.size(), tamanhoReal)`.
3. Calcule `int inicio = page * tamanhoReal`. Se `inicio >= baseCompleta.size()`, `content` deve ser `List.of()`; senão recorte `List.copyOf(baseCompleta.subList(inicio, Math.min(inicio + tamanhoReal, baseCompleta.size())))`. Defina `boolean hasNext = (page + 1) < totalPages` e retorne `new Page<>(content, page, tamanhoReal, totalElements, totalPages, hasNext)`.

## 💡 Dica
No Java 18+, `Math.ceilDiv(a, b)` calcula a divisão inteira arredondada para cima sem precisar converter para `double`! **Erro clássico de produção em Spring Boot:** deixar `max-page-size` destravado — um robô chama `?page=0&size=10000000` e causa negação de serviço (DoS) no banco de dados. Sempre configure `spring.data.web.pageable.max-page-size=50`!

## ✅ Resultado esperado
```text
Pagina 0 -> items=[PED-01, PED-02, PED-03, PED-04] | page=0/3 | total=10 | size=4 | hasNext=true
Pagina 2 -> items=[PED-09, PED-10] | page=2/3 | total=10 | size=4 | hasNext=false
Pagina 9 -> items=[] | page=9/3 | total=10 | size=4 | hasNext=false
Teto max -> size solicitado=5000, size aplicado=50
```
