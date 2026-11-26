# Exercício 30 — Operador Ternário Limpo vs Ternário Aninhado Ilegível

## 🎯 Objetivo
Utilizar o operador condicional ternário (`condicao ? a : b`) para atribuições binárias diretas com `const`, evitando a antiprática de ternários aninhados.

## 📖 Conceito (Aprenda antes de codar)
Qual é a diferença fundamental entre `if / else` e o **operador ternário (`condicao ? valorSeVerdadeiro : valorSeFalso`)**? Na gramática do JavaScript, `if / else` é uma **instrução (*statement*)**: ela não produz um valor, logo você **não pode** escrever `const taxa = if (vip) { 0 } else { 10 }`! Isso nos obrigava a usar `let taxa;` mutável antes do `if`.

Já o operador ternário é uma **expressão (*expression*)**: ele avalia a condição e **retorna diretamente o valor escolhido**, permitindo manter suas variáveis 100% imutáveis com `const` (`const taxa = vip ? 0 : 10;`) ou interpolar direto dentro de um *Template Literal*!

**Quando o ternário vira vilão?** Quando alguém aninha um ternário dentro de outro: `nota >= 9 ? "A" : nota >= 7 ? "B" : nota >= 5 ? "C" : "D"`. Ternários aninhados destroem a leitura rápida e geram bugs de associatividade. Regra de engenharia limpa: **ternário é para escolhas binárias simples (A ou B); para 3 ou mais caminhos, use `if / else if` ou uma função auxiliar.**

```javascript
// Cenário análogo: definindo cota de upload imutável com const
const planoPago = true;
const limiteUploadMb = planoPago ? 500 : 50;
console.log(`Seu limite é de ${limiteUploadMb}MB (${planoPago ? "PRO" : "FREE"})`);
```

## 📝 O que fazer
1. Com `const tempoAssinaturaMeses = 14;`, `const pagamentoEmDia = true;` e `const valorFaturaCentavos = 20000;` (R$ 200,00), use um ternário limpo em `const percentualCashback` para escolher `10` se `tempoAssinaturaMeses >= 12`, caso contrário `5`.
2. Use um segundo ternário simples em `const statusConta` para escolher `"Ativa"` se `pagamentoEmDia` for verdadeiro, ou `"Inadimplente"` caso contrário.
3. Calcule `cashbackCentavos = pagamentoEmDia ? Math.round((valorFaturaCentavos * percentualCashback) / 100) : 0` e imprima as três linhas formatadas.

## 💡 Dica
Não use ternário apenas para executar efeitos colaterais sem guardar o retorno (como `valido ? salvar() : cancelar();`). Se você não está atribuindo ou retornando o valor resultante, um `if / else` tradicional comunica muito melhor que se trata de fluxo de controle!

## ✅ Resultado esperado
```text
Status da assinatura: Ativa
Alíquota de fidelidade: 10%
Cashback creditado: R$ 20.00
```
