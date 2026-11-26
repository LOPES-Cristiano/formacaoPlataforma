# Exercício 90 — Desafio Final Java 25 — Mini-ERP Comercial Completo

## 🎯 Objetivo
Consolidar toda a jornada da Formação Java 25 em um Mini-ERP Comercial com cadastro indexado, controle de estoque transacional, cálculo tributário por `enum`, exceções de domínio, `record`, `BigDecimal` e relatórios via Streams.

## 📖 Conceito (Aprenda antes de codar)
Parabéns por chegar ao **Exercício 90 — O Desafio Final da Formação Java 25**! Aqui todas as peças que você construiu desde os tipos primitivos até o Java moderno se encaixam em um único sistema coeso: um **Mini-ERP Comercial**!

Veja a arquitetura completa que você vai orquestrar:
- **Domínio Tributário (`enum CategoriaFiscal`)**: cada categoria (`HARDWARE`, `SERVICO`, `LIVRO`) conhece sua própria alíquota de imposto e sabe calcular o tributo sobre qualquer valor em `BigDecimal`.
- **Entidade Mutável Controlada (`ProdutoErp`) + Exceção de Domínio (`EstoqueInsuficienteException`)**: protege o saldo de estoque impedindo vendas maiores que a disponibilidade.
- **Registro Imutável de Auditoria (`record VendaRealizada`)**: cada venda aprovada gera um fato histórico imutável com valor bruto e imposto calculado.
- **Inteligência Analítica (Streams + `Comparator` + `BigDecimal`)**: consolida faturamento bruto, total de impostos, receita líquida, produto campeão de faturamento e posição remanescente de estoque!

## 📝 O que fazer
1. No `enum CategoriaFiscal`, implemente `BigDecimal calcularImposto(BigDecimal valorBruto)` multiplicando `valorBruto` por `aliquota` com `.setScale(2, RoundingMode.HALF_UP)`.
2. Em `ProdutoErp`, implemente `baixarEstoque(int qtd)` validando `qtd <= 0` (`IllegalArgumentException`) e `qtd > estoque` (lançando `EstoqueInsuficienteException` com a mensagem `String.format("Estoque insuficiente (disponivel: %d, solicitado: %d)", estoque, qtd)`).
3. Em `MiniErp`, implemente `registrarVenda(String sku, int qtd)`: busque o produto no `Map` (lançando `IllegalArgumentException` se SKU não existir), baixe o estoque, calcule `valorBruto` e `imposto`, grave um `VendaRealizada` no histórico e retorne-o.
4. No `main`, cadastre `SKU-01` (`"Servidor Mini"`, `HARDWARE`, `4000.00`, est `5`), `SKU-02` (`"Consultoria Cloud"`, `SERVICO`, `1500.00`, est `10`) e `SKU-03` (`"Livro Java 25"`, `LIVRO`, `120.00`, est `20`). Processe na ordem as 4 tentativas de venda (`SKU-01` x2, `SKU-02` x3, `SKU-01` x4 que falhará por estoque, e `SKU-03` x5) tratando `EstoqueInsuficienteException`, e imprima o Relatório Executivo Final exatamente como esperado!

## 💡 Dica
Para encontrar a venda campeã de valor bruto usando Streams, basta usar `historico.stream().max(Comparator.comparing(VendaRealizada::valorBruto)).orElseThrow()`!

## ✅ Resultado esperado
```text
Venda aprovada: 2x Servidor Mini | Bruto: R$ 8000.00 | Imposto: R$ 960.00
Venda aprovada: 3x Consultoria Cloud | Bruto: R$ 4500.00 | Imposto: R$ 225.00
Venda recusada [SKU-01]: Estoque insuficiente (disponivel: 3, solicitado: 4)
Venda aprovada: 5x Livro Java 25 | Bruto: R$ 600.00 | Imposto: R$ 0.00
=== Relatorio Executivo Mini-ERP ===
Vendas concluidas: 3
Faturamento bruto: R$ 13100.00
Impostos apurados: R$ 1185.00
Receita liquida: R$ 11915.00
Maior venda: Servidor Mini (R$ 8000.00)
Estoque final: [SKU-01=3, SKU-02=7, SKU-03=15]
```
