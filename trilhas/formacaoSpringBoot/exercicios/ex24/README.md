# Exercício 24 — Projeto Final Spring Boot — API Comercial Completa com Testes de Aceite

## 🎯 Objetivo
Unificar todos os pilares da trilha construindo o fluxo ponta a ponta de uma API Comercial (`Controller -> Service -> Repository`, DTOs `record`, `BigDecimal`, `@Version`, `Idempotency-Key` e `ProblemDetail`) validada por uma suíte de testes de aceite.

## 📖 Conceito (Aprenda antes de codar)
Parabéns por chegar ao desafio final! Agora vamos conectar as peças que formam um microsserviço **Spring Boot** de nível sênior em uma única arquitetura coesa:

```text
[Cliente HTTP]
      |  POST /api/pedidos (Idempotency-Key + CriarPedidoRequest DTO)
      v
[PedidoController] ----(captura excecoes -> ProblemDetail 400/404/422)
      |
      v
[PedidoService]
  |-- 1. Valida entrada obrigatoria (idempotencyKey, sku, quantidade > 0)
  |-- 2. Verifica cache de Idempotency-Key (evita cobranca e baixa dupla!)
  |-- 3. Busca Produto com Optional.orElseThrow (404 se inexistente)
  |-- 4. Verifica estoque disponivel (422 se insuficiente) e atualiza com @Version
  |-- 5. Calcula total com BigDecimal + HALF_EVEN (aplicando 10% se cupom "VIP10")
  |-- 6. Salva Pedido e retorna PedidoResponse imutavel (201 Created)
```

Quem domina cada engrenagem dessa arquitetura em Java 25 puro sabe exatamente o que o Spring Boot faz quando anota `@RestController`, `@Service`, `@Transactional`, `@Valid` e `@RestControllerAdvice` — e resolve qualquer incidente de produção com segurança!

## 📝 O que fazer
1. Em `PedidoComercialService.criarPedido(CriarPedidoRequest req)`: valide se `req.idempotencyKey()` ou `req.sku()` são nulos/`isBlank()` ou se `req.quantidade() <= 0`, lançando `RequisicaoInvalidaException("Dados do pedido invalidos")`.
2. Consulte `cacheIdempotencia`: se a `idempotencyKey` já foi processada, retorne imediatamente o `PedidoResponse` salvo anteriormente (sem baixar estoque de novo!).
3. Busque o `ProdutoEstoque` no `produtoRepo.findBySku(req.sku())` usando `.orElseThrow(() -> new RecursoInexistenteException("SKU nao encontrado: " + req.sku()))`. Se `produto.estoque() < req.quantidade()`, lance `RegraDeDominioException("Estoque insuficiente para " + req.sku())`.
4. Baixe o estoque chamando `produtoRepo.atualizarEstoqueComVersao(produto, produto.estoque() - req.quantidade())`. Calcule `bruto = produto.precoUnitario().multiply(BigDecimal.valueOf(req.quantidade()))`; se `"VIP10".equalsIgnoreCase(req.cupom())`, aplique 10% de desconto (`bruto.multiply(new BigDecimal("0.90"))`), arredondando o `valorFinal` com `setScale(2, RoundingMode.HALF_EVEN)`. Salve o `PedidoResponse`, guarde no `cacheIdempotencia` e retorne-o!
5. Em `PedidoComercialController.postPedido(CriarPedidoRequest req)`, chame `service.criarPedido(req)`: se a chave já existia antes da chamada (ou marque via verificação simples / retorno `201` na criação), retorne `RespostaApi.sucesso(201, dto)` e traduza `RequisicaoInvalidaException -> 400`, `RecursoInexistenteException -> 404` e `RegraDeDominioException -> 422`.

## 💡 Dica
Siga a ordem exata das validações no `Service`: validar parâmetros baratos em memória -> checar idempotência -> consultar banco -> validar estoque -> persistir mutação! **Erro clássico de produção em Spring Boot:** verificar estoque ou cobrar gateway *antes* de consultar a tabela de idempotência — na retentativa de rede, o cliente recebe erro `422 Sem Estoque` da própria compra que ele acabou de concluir!

## ✅ Resultado esperado
```text
Aceite 1 (Criacao c/ VIP10) -> 201 | Pedido #1 | SKU-NOTE x2 | Total: R$ 7200.00
Aceite 2 (Retry Idempotente)-> 201 | Pedido #1 | Estoque preservado: 3 (versao: 1)
Aceite 3 (Quantidade <= 0)  -> 400 | Dados do pedido invalidos
Aceite 4 (SKU Inexistente)  -> 404 | SKU nao encontrado: SKU-FANTASMA
Aceite 5 (Sem Estoque)      -> 422 | Estoque insuficiente para SKU-NOTE
PROJETO FINAL APROVADO: Todos os 5 testes de aceite passaram!
```
