# Exercício 21 — Testes Automatizados de `Service` com *Fake Repository* (Padrão Arrange-Act-Assert)

## 🎯 Objetivo
Escrever testes unitários rápidos e isolados para uma classe de `Service` usando um *Fake Repository* em memória e estruturando cada cenário no padrão *Arrange-Act-Assert* (AAA).

## 📖 Conceito (Aprenda antes de codar)
Subir o contexto inteiro do Spring Boot + container Docker do PostgreSQL (`@SpringBootTest`) leva vários segundos. Na **Pirâmide de Testes**, centenas de regras de negócio da camada `@Service` devem ser validadas em **milissegundos** com testes unitários puros (JUnit 5 + *Fake Repository* ou *Mockito*), sem tocar em rede nem disco!

```java
// Teste unitario rapido em JUnit 5 (sem @SpringBootTest!):
class CupomServiceTest {
    @Test
    void deveAplicarDescontoQuandoCupomValido() {
        // 1. ARRANGE (Preparar cenario e Fake Repository)
        FakeCupomRepository repo = new FakeCupomRepository();
        repo.salvar(new Cupom("PROMO10", new BigDecimal("0.10"), new BigDecimal("100.00"), 5));
        CupomService service = new CupomService(repo);

        // 2. ACT (Executar a acao sob teste)
        BigDecimal totalLiquido = service.aplicar("PROMO10", new BigDecimal("200.00"));

        // 3. ASSERT (Verificar resultado e efeitos colaterais)
        assertEquals(new BigDecimal("180.00"), totalLiquido);
        assertEquals(4, repo.buscar("PROMO10").orElseThrow().usosRestantes());
    }
}
```

Graças à **Injeção via Construtor** que você aprendeu no Módulo 1, testar o `CupomService` exige apenas `new CupomService(new FakeCupomRepository())`!

## 📝 O que fazer
1. Complete o `FakeCupomRepository` implementando `salvar(CupomRegra cupom)` (guardando no mapa por `cupom.codigo().toUpperCase()`) e `buscarPorCodigo(String codigo)` (retornando `Optional.ofNullable(...)`).
2. Implemente `testeCaminhoFeliz()`: prepare um cupom `"VIP10"` (10% = `"0.10"`, mínimo `"100.00"`, `2` usos), aplique sobre `"250.00"` e valide que o retorno é `"225.00"` (`compareTo == 0`) e que `usosRestantes` caiu para `1`.
3. Implemente `testeAbaixoDoMinimo()` e `testeCupomEsgotado()`: verifique que ambos lançam `RegraCupomException` quando violam as regras (pedido de `"80.00"` para mínimo `"100.00"`, e cupom com `0` usos restantes).

## 💡 Dica
Um bom teste não valida apenas o caminho feliz: pelo menos metade dos seus testes deve provar que entradas inválidas são barradas e não corrompem o estado do banco! **Erro clássico de produção em Spring Boot:** anotar **todas** as 300 classes de teste com `@SpringBootTest` — a esteira de CI/CD passa a demorar 45 minutos e o time para de rodar os testes antes do deploy.

## ✅ Resultado esperado
```text
[PASS] deveAplicarDescontoEDecrementarUso
[PASS] deveBloquearPedidoAbaixoDoValorMinimo
[PASS] deveBloquearCupomComUsosEsgotados
Suite concluida: 3/3 testes unitarios passaram!
```
