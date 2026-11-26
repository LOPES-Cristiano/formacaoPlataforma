# Exercício 01 — O Problema do Forte Acoplamento (`new MySqlRepository()` Fixo no Service)

## 🎯 Objetivo
Identificar e eliminar o forte acoplamento causado por `new MySqlRepository()` fixo dentro da camada de serviço, permitindo trocar a infraestrutura sem reescrever a regra de negócio.

## 📖 Conceito (Aprenda antes de codar)
Quando uma classe de negócio faz `private final MySqlPedidoRepository repo = new MySqlPedidoRepository();` diretamente no próprio corpo, ela sofre de **forte acoplamento**. Isso significa que `PedidoService` sabe demais: além de conhecer a regra de pedidos, ele decide *qual* banco de dados usar e *como* instanciá-lo. Em um projeto real, isso impede rodar testes rápidos em memória (sem subir um container MySQL) e exige editar a classe de negócio se a empresa migrar para PostgreSQL.

No **Spring Boot**, esse é o motivo pelo qual evitamos dar `new` em dependências de infraestrutura dentro de um `@Service`. Em vez disso, o serviço declara apenas o contrato (`interface`) de que precisa e recebe a implementação pronta de fora:

```java
// Em um projeto real com Spring Boot:
@Repository
public class MySqlPedidoRepository implements RepositorioPedido { ... }

@Service
public class PedidoService {
    private final RepositorioPedido repository; // Depende do contrato, nao da classe concreta!

    public PedidoService(RepositorioPedido repository) {
        this.repository = repository; // O Spring Boot injeta a implementacao aqui
    }
}
```

Neste primeiro exercício, você vai quebrar o `new MySqlPedidoRepository()` fixo dentro de `PedidoService` em Java 25 puro para que o mesmo serviço funcione tanto em produção (MySQL) quanto em testes rápidos (Memória).

## 📝 O que fazer
1. Na classe `PedidoService`, remova a instanciação fixa `new MySqlPedidoRepository()` e altere o tipo do atributo `repository` para a interface `RepositorioPedido` (`private final RepositorioPedido repository;`).
2. Crie o construtor `PedidoService(RepositorioPedido repository)` atribuindo a dependência recebida ao campo `this.repository`.
3. No método `fecharPedido(String codigo)`, valide se `codigo` é nulo ou em branco (`isBlank()`), lançando `IllegalArgumentException("Codigo do pedido obrigatorio")`; caso válido, delegue para `repository.salvar(codigo.trim())`.
4. No `main`, passe `new MySqlPedidoRepository()` ao criar `serviceProducao` (fechando `"PED-901"`) e crie também um `serviceTeste` com `new MemoriaPedidoRepository()` fechando `"PED-902"` e imprimindo o resultado.

## 💡 Dica
Se você precisa abrir e editar `PedidoService.java` toda vez que quer rodar um teste sem banco de dados, sua classe ainda está acoplada. **Erro clássico de produção em Spring Boot:** anotar a classe com `@Service`, mas continuar fazendo `new RestTemplate()` ou `new MySqlRepository()` dentro dos métodos — isso ignora completamente o gerenciamento do Spring, impede mocks em testes e desperdiça conexões.

## ✅ Resultado esperado
```text
[MySQL] Pedido persistido no disco: PED-901
[MEMORIA] Pedido salvo em RAM para teste: PED-902
```
