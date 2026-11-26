# Exercício 77 — Formatação Profissional de Moeda e Datas com `Intl`

## 🎯 Objetivo
Formatar moedas BRL, percentuais e datas no padrão brasileiro com a API nativa `Intl`, aplicando normalização de espaços e fuso horário determinístico.

## 📖 Conceito (Aprenda antes de codar)
Concatenar `"R$ " + valor.toFixed(2)` não separa milhares com ponto nem troca o ponto decimal por vírgula (`R$ 12.540,90`). Para internacionalização real sem instalar bibliotecas externas, o JavaScript traz o namespace nativo **`Intl`** (`Intl.NumberFormat` e `Intl.DateTimeFormat`), que reutiliza instâncias formatadoras de alta performance.

Em testes automatizados no Node.js, duas boas práticas evitam dores de cabeça:
1. **Espaço não-quebrável (`\u00A0`)**: o padrão `pt-BR` de moeda insere um espaço especial entre `R$` e os dígitos (`"R$\u00A012.540,90"`). Normalizar com `.replace(/\s+/g, " ")` garante comparação previsível com strings comuns!
2. **Fuso horário explícito (`timeZone: "UTC"`)**: sem informar `timeZone`, `Intl.DateTimeFormat` usa o relógio local da máquina (que muda entre São Paulo, Manaus e servidores em nuvem UTC!).

```js
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const textoLimpo = brl.format(1500.5).replace(/\s+/g, " "); // "R$ 1.500,50"
```

## 📝 O que fazer
1. Crie um formatador `formatadorBRL` com `new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })` e uma função `moedaBRL(valor)` que retorne `formatadorBRL.format(valor).replace(/\s+/g, " ")`.
2. Crie um formatador percentual `formatadorPct` com `new Intl.NumberFormat("pt-BR", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1 })`.
3. Crie um formatador de data `formatadorDataUTC` com `new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC", day: "2-digit", month: "2-digit", year: "numeric" })`.
4. Formate `fatura.valor` (`12540.9`), `fatura.desconto` (`0.125`) e `new Date(fatura.vencimentoIso)` (`"2026-08-20T00:00:00Z"`) imprimindo as 3 linhas do resultado esperado.

## 💡 Dica
Instancie `new Intl.NumberFormat(...)` e `new Intl.DateTimeFormat(...)` **uma única vez** fora de laços de repetição e reutilize `.format(valor)`! Criar instâncias `Intl` repetidamente dentro de um `for` de milhares de itens é dezenas de vezes mais lento do que reaproveitar o formatador.

## ✅ Resultado esperado
```text
Cliente: Construtora Horizonte
Valor: R$ 12.540,90 | Desconto: 12,5%
Vencimento (UTC): 20/08/2026
```
