# Exercício 14 — Atomicidade Transacional (Estilo `@Transactional` com Rollback em Caso de Falha)

## 🎯 Objetivo
Implementar um executor transacional estilo `@Transactional` / `TransactionTemplate` que garante *tudo ou nada* (commit no sucesso e rollback automático em `RuntimeException`).

## 📖 Conceito (Aprenda antes de codar)
Imagine uma transferência Pix: o passo 1 debita `R$ 300.00` da conta da Ana; o passo 2 tenta creditar na conta destino, mas falha porque ela está bloqueada judicialmente! Sem **atomicidade transacional (letra A do ACID)**, os `R$ 300.00` somem da conta da Ana e não entram em lugar nenhum!

No **Spring Boot**, anotamos o método do serviço com `@Transactional` (ou usamos `TransactionTemplate`):

```java
@Service
public class TransferenciaService {

    @Transactional // O Proxy AOP do Spring abre BEGIN antes e faz COMMIT no fim (ou ROLLBACK se estourar RuntimeException!)
    public void transferir(String origem, String destino, BigDecimal valor) {
        contaRepository.debitar(origem, valor);
        contaRepository.creditar(destino, valor); // Se falhar aqui, o debito acima sofre ROLLBACK!
    }
}
```

Construindo um `GerenciadorTransacional` em Java puro com captura de *snapshot* antes da unidade de trabalho e restauração no `catch (RuntimeException ex)`, você entende exatamente como o proxy transacional protege a consistência do banco.

## 📝 O que fazer
1. Em `GerenciadorTransacional.executarEmTransacao(BancoContas banco, Runnable operacao)`, capture primeiro um backup do estado atual chamando `Map<String, BigDecimal> snapshot = banco.tirarSnapshot();`.
2. Dentro de um bloco `try`, execute `operacao.run()`. Se concluir sem erro, as alterações permanecem (*commit*).
3. No `catch (RuntimeException ex)`, desfaça todas as alterações parciais chamando `banco.restaurarSnapshot(snapshot)` (*rollback*) e **relance** `ex` (`throw ex;`) para avisar o chamador que a operação falhou!

## 💡 Dica
Repare como é essencial **relançar** a `RuntimeException` após o rollback — se você engolir a exceção, o Controller achará que a transferência deu `200 OK`! **Erro clássico de produção em Spring Boot:** chamar um método `@Transactional` de dentro da **própria classe** (`this.transferir(...)`, chamado *self-invocation*) — como a chamada não passa pelo Proxy externo do Spring, a transação nunca é aberta e o rollback não funciona!

## ✅ Resultado esperado
```text
Apos Pix valido (200.00): Ana=800.00 | Loja=700.00
Falha capturada com Rollback: Conta destino bloqueada: Conta-Fraude
Saldos intactos apos falha: Ana=800.00 | Loja=700.00
```
