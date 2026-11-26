# Exercício 48 — Desafio POO — Sistema de Assinaturas e Cobrança com os 4 Pilares

## 🎯 Objetivo
Construir do zero uma arquitetura coesa de faturamento recorrente unindo Abstração, Encapsulamento (`#`, `get`/`set`, `static`), Herança (`extends`/`super`), Polimorfismo e Composição.

## 📖 Conceito (Aprenda antes de codar)
Parabéns por chegar ao desafio de coroamento dos fundamentos e de Orientação a Objetos da trilha! Neste projeto autocontido, você vai orquestrar em um único domínio de **SaaS (Sistema de Assinaturas e Faturamento Mensal — MRR)** todos os conceitos construídos até aqui:

1. **Abstração & Encapsulamento**: `PlanoAssinatura` guarda estado sensível em campos privados (`#cliente`, `#mensalidadeBaseCentavos`), protege invariantes via `get`/`set` (impedindo mensalidade zero/negativa) e contabiliza instâncias globalmente com `static #totalAssinaturas = 0`.
2. **Herança (`extends` / `super`)**: `PlanoIndividual` e `PlanoEmpresarial` especializam `PlanoAssinatura` reaproveitando a infraestrutura da classe base.
3. **Polimorfismo**: cada subclasse sobrescreve `obterNomePlano()` e (no empresarial) `calcularFaturaCentavos()` somando assentos extras, enquanto `gerarLinhaFatura()` despacha polimorficamente sem um único `if`.
4. **Composição + Aritmética em Centavos**: `ProcessadorFaturamento` agrega uma coleção privada `#assinaturas = []`, valida `instanceof PlanoAssinatura` e fecha o ciclo mensal com precisão financeira absoluta!

```javascript
// Visão arquitetural da colaboração entre as classes:
// ProcessadorFaturamento (tem-muitos) ---> PlanoAssinatura (base abstrata/encapsulada)
//                                              ├── PlanoIndividual (é-um)
//                                              └── PlanoEmpresarial (é-um + assentos extras)
```

## 📝 O que fazer
1. Crie `class PlanoAssinatura` com `static #totalAssinaturas = 0`, privados `#cliente` e `#mensalidadeBaseCentavos = 0`, `constructor(cliente, mensalidadeBaseCentavos)` (usando o setter e incrementando `PlanoAssinatura.#totalAssinaturas++`), `get cliente()`, `get mensalidadeBaseCentavos()`, `set mensalidadeBaseCentavos(valor)` (lança `RangeError` se `valor <= 0`), `static obterTotalAssinaturas()`, `obterNomePlano()` (retornando `"Base"`), `calcularFaturaCentavos()` (retornando `this.#mensalidadeBaseCentavos`) e `gerarLinhaFatura()` retornando `` `Cliente: ${this.cliente} | Plano: ${this.obterNomePlano()} | Fatura: R$ ${(this.calcularFaturaCentavos() / 100).toFixed(2)}` ``.
2. Crie `class PlanoIndividual extends PlanoAssinatura` (`constructor(cliente)` chama `super(cliente, 3990)` e sobrescreve `obterNomePlano()` retornando `"Individual"`) e `class PlanoEmpresarial extends PlanoAssinatura` (privado `#assentosExtras`, `constructor(cliente, assentosExtras = 0)` chama `super(cliente, 9990)`, sobrescreve `obterNomePlano()` para `` `Empresarial (+${this.#assentosExtras} assentos)` `` e `calcularFaturaCentavos()` somando `super.calcularFaturaCentavos() + this.#assentosExtras * 1500`).
3. Crie `class ProcessadorFaturamento` com `#assinaturas = []`, método `registrar(plano)` (validando `plano instanceof PlanoAssinatura`) e método `fecharCicloMensal()` que imprime a linha de fatura de cada assinatura, a receita recorrente total (`MRR`) e `PlanoAssinatura.obterTotalAssinaturas()`. Registre `new PlanoIndividual("Ana")` e `new PlanoEmpresarial("TechCorp", 3)` e feche o ciclo!

## 💡 Dica
Confira a matemática exata em centavos antes de formatar: `PlanoIndividual` custa `3990` (R$ 39,90); `PlanoEmpresarial` com `3` assentos extras custa `9990 + (3 * 1500) = 14490` (R$ 144,90). Somando ambos, o MRR fecha em `18480` centavos (`R$ 184.80`)!

## ✅ Resultado esperado
```text
Cliente: Ana | Plano: Individual | Fatura: R$ 39.90
Cliente: TechCorp | Plano: Empresarial (+3 assentos) | Fatura: R$ 144.90
Receita recorrente mensal (MRR): R$ 184.80
Total de assinaturas ativas: 2
```
