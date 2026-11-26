# Exercício 07 — Mapper Limpo `Entity <-> DTO` e Imutabilidade de Contratos

## 🎯 Objetivo
Isolar a conversão entre `Entity` e `DTO` em um `Mapper` dedicado e blindar coleções dentro de `record`s usando cópia defensiva (`List.copyOf`).

## 📖 Conceito (Aprenda antes de codar)
Um erro sutil ao usar `record` em Java é achar que `record PedidoResponse(Long id, List<String> itens)` torna a lista `itens` automaticamente imutável. O `record` torna apenas a **referência** ao campo `final`; se alguém passar um `ArrayList` mutável, código externo ainda pode chamar `response.itens().add("ITEM_FALSO")`!

A solução elegante do Java moderno é o **construtor compacto** do `record` com `List.copyOf(...)`:

```java
public record PedidoResponse(Long id, String clienteEmail, int quantidadeItens, List<String> skus, BigDecimal total) {
    public PedidoResponse {
        skus = List.copyOf(skus); // Copia defensiva imutavel + rejeita elementos null!
    }
}
```

No **Spring Boot**, concentramos a tradução entre camadas em um componente **Mapper** (escrito manualmente como `@Component` ou gerado em tempo de compilação com bibliotecas como *MapStruct*). Assim, nem o `@RestController` nem a `@Entity` ficam poluídos com código repetitivo de `de/para`.

## 📝 O que fazer
1. No `record PedidoResponse`, adicione um construtor compacto (`public PedidoResponse { ... }`) fazendo `skus = List.copyOf(skus);` para garantir imutabilidade profunda da lista.
2. Em `PedidoMapper.toEntity(CriarPedidoRequest req, Long novoId)`, retorne uma `PedidoEntity` com `novoId`, `req.clienteEmail().trim().toLowerCase()`, uma cópia da lista de SKUs, `req.valorTotal()` e o código interno `"AUD-" + novoId`.
3. Em `PedidoMapper.toResponse(PedidoEntity entity)`, converta a entidade para `PedidoResponse` preenchendo `quantidadeItens` com `entity.getSkus().size()` e sem expor `codigoAuditoriaInterno`.

## 💡 Dica
`List.copyOf(colecao)` no Java 10+ é super otimizado: se a coleção recebida já for imutável, ele nem aloca memória duplicada! **Erro clássico de produção em Spring Boot:** colocar métodos `.toDto()` e `fromDto()` dentro da própria classe `@Entity` — em poucos meses sua entidade JPA passa a importar dezenas de DTOs de telas diferentes, criando acoplamento circular entre banco e API.

## ✅ Resultado esperado
```text
Cliente normalizado: carlos@loja.com.br | Itens: 2 | SKUs: [SKU-NOTE, SKU-HUB]
Auditoria preservada na Entity: AUD-100
Lista do DTO protegida contra mutacao externa: true
```
