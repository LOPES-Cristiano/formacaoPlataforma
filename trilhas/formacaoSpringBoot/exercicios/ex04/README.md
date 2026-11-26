# Exercício 04 — Arquitetura em Camadas (`Controller` -> `Service` -> `Repository`)

## 🎯 Objetivo
Estruturar o fluxo completo de uma requisição separando responsabilidades entre `Controller` (protocolo/formato), `Service` (regras de negócio) e `Repository` (persistência).

## 📖 Conceito (Aprenda antes de codar)
Em APIs profissionais com **Spring Boot**, dividimos a aplicação em camadas com fronteiras bem definidas para evitar o temido *Spaghetti Code*:

1. **`@RestController` (Camada de Entrada/Apresentação):** Recebe dados externos (JSON/parâmetros HTTP), delega o trabalho ao `Service` e devolve uma resposta HTTP adequada (`201 Created`, `400 Bad Request`). **Não calcula imposto nem acessa tabela do banco direto!**
2. **`@Service` (Camada de Negócio):** Coração da aplicação. Higieniza dados, valida invariantes de domínio (ex.: preço positivo, nome obrigatório) e orquestra chamadas aos repositórios.
3. **`@Repository` (Camada de Persistência):** Foca exclusivamente em salvar e buscar entidades no armazenamento (SQL, NoSQL ou memória), gerando IDs e abstraindo detalhes de dados.

```java
// Fluxo unidirecional saudavel no Spring Boot:
// HTTP Request -> @RestController -> @Service -> @Repository -> Banco de Dados
```

Quando cada camada respeita seu papel, você pode expor a mesma regra do `ProdutoService` via REST, mensageria (Kafka/RabbitMQ) ou job agendado (`@Scheduled`) sem duplicar uma única linha de validação!

## 📝 O que fazer
1. Em `ProdutoRepository.salvar(String nome, BigDecimal preco)`, gere o ID sequencial incrementando `sequenciaId` (`++sequenciaId`), instancie `new Produto(id, nome, preco)`, adicione à lista `tabela` e retorne o produto criado.
2. Em `ProdutoService.cadastrar(String nomeBruto, BigDecimal preco)`, valide se `nomeBruto` é nulo ou `isBlank()` (lançando `IllegalArgumentException("Nome do produto obrigatorio")`) e se `preco == null || preco.compareTo(BigDecimal.ZERO) <= 0` (lançando `IllegalArgumentException("Preco deve ser maior que zero")`). Se válido, normalize `nomeBruto.trim()` e salve com `preco.setScale(2, RoundingMode.HALF_EVEN)`.
3. Em `ProdutoController.postProduto(String nome, String precoTexto)`, converta `new BigDecimal(precoTexto)`, chame `service.cadastrar(...)` e retorne `"201 CREATED | #" + p.id() + " " + p.nome() + " (R$ " + p.preco() + ")"`. Capture `IllegalArgumentException` (incluindo `NumberFormatException`, que herda dela!) retornando `"400 BAD REQUEST | " + e.getMessage()`.

## 💡 Dica
Repare que `NumberFormatException` estende `IllegalArgumentException` no Java, mas se quiser uma mensagem limpa para número inválido, trate ou valide antes! Aqui todos os `precoTexto` de teste são números válidos para testar as regras do `Service`. **Erro clássico de produção em Spring Boot:** injetar `ProdutoRepository` direto no `@RestController` para 'ganhar tempo' — meses depois, 4 controllers diferentes salvam produtos sem validar preço negativo.

## ✅ Resultado esperado
```text
201 CREATED | #1 Teclado Mecanico (R$ 350.00)
201 CREATED | #2 Mouse Sem Fio (R$ 129.90)
400 BAD REQUEST | Nome do produto obrigatorio
400 BAD REQUEST | Preco deve ser maior que zero
Total salvo no banco: 2
```
