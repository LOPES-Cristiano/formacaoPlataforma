# Exercício 15 — Pegadinha de Concorrência (Caça-Bug) — *Race Condition* no Estoque e *Optimistic Locking* (`@Version`)

## 🎯 Objetivo
Corrigir uma *Race Condition* (*Lost Update*) de venda duplicada de último item em estoque implementando controle de concorrência otimista com número de versão (`@Version`).

## 📖 Conceito (Aprenda antes de codar)
Black Friday, 23h59: resta **apenas 1 console PS5** no estoque (`quantidade = 1, versao = 0`). Dois clientes clicam em "Comprar" no exato mesmo milissegundo:
1. A Requisição A lê do banco `quantidade = 1, versao = 0`.
2. A Requisição B também lê do banco `quantidade = 1, versao = 0`.
3. Ambas passam no `if (quantidade >= 1)` e gravam `quantidade = 0`! Resultado sem proteção: **2 vendas aprovadas para 1 único produto físico**!

No **Spring Data JPA / Hibernate**, resolvemos isso sem travar a tabela inteira usando **Optimistic Locking (`@Version`)**:

```java
@Entity
public class ProdutoEstoque {
    @Id private String sku;
    private int quantidade;

    @Version // O Hibernate adiciona 'WHERE sku = ? AND versao = ?' e incrementa versao + 1 no UPDATE!
    private long versao;
}
```

Quando a Requisição A salva primeiro, a versão no banco sobe de `0` para `1`. Milissegundos depois, quando a Requisição B tenta salvar ainda achando que a versão é `0`, o `WHERE versao = 0` afeta zero linhas e o Spring lança `ObjectOptimisticLockingFailureException` (convertida em `409 Conflict`)!

## 📝 O que fazer
1. Analise o bug em `EstoqueRepository.salvarComControleVersao(ItemEstoque lidoPeloCliente, int novaQuantidade)`: hoje ele sobrescreve o mapa sem checar se `atualNoBanco.versao()` ainda é igual a `lidoPeloCliente.versao()`.
2. Corrija `salvarComControleVersao`: compare `atualNoBanco.versao() != lidoPeloCliente.versao()`. Se forem diferentes, lance `ConflitoVersaoException("Conflito @Version em " + lidoPeloCliente.sku() + ": lido v" + lidoPeloCliente.versao() + ", atual v" + atualNoBanco.versao())`.
3. Caso a versão bata, grave no mapa um novo `ItemEstoque(lidoPeloCliente.sku(), novaQuantidade, atualNoBanco.versao() + 1)` e retorne-o.

## 💡 Dica
O *Optimistic Locking* (`@Version`) é ideal quando leituras são muito mais frequentes que colisões de escrita, pois não bloqueia conexões do pool JDBC. **Erro clássico de produção em Spring Boot:** confiar apenas em `if (produto.getQuantidade() >= qtd)` no Java sem `@Version` na entidade — sob carga simultânea, duas transações `READ COMMITTED` leem o mesmo saldo antes do commit uma da outra.

## ✅ Resultado esperado
```text
Cliente 1 -> Compra aprovada! Estoque restante: 0 (nova versao: 1)
Cliente 2 -> 409 CONFLICT: Conflito @Version em SKU-PS5: lido v0, atual v1
Estado final no banco: ItemEstoque[sku=SKU-PS5, quantidade=0, versao=1]
```
