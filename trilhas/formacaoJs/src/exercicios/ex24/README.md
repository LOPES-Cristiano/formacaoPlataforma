# Exercício 24 — Decisão Simples com `if / else`

## 🎯 Objetivo
Controlar a bifurcação do fluxo de execução usando `if / else` com blocos `{ ... }` bem delimitados e escopo limpo.

## 📖 Conceito (Aprenda antes de codar)
Até agora nossos scripts executaram todas as linhas de cima para baixo. Com a estrutura condicional `if / else`, ensinamos o programa a **tomar decisões mutuamente exclusivas**: o motor V8 avalia a expressão entre parênteses `if (condicao)`, converte o resultado via `ToBoolean` se necessário e salta (*branch jump* no bytecode) diretamente para o bloco vencedor, ignorando completamente o outro caminho.

Embora o JavaScript permita omitir as chaves `{ ... }` quando há apenas uma linha após o `if`, **sempre use chaves em ambos os blocos**. Omitir chaves já causou vulnerabilidades históricas famosas (como o bug *goto fail*), porque ao adicionar uma segunda linha indentada embaixo, ela roda incondicionalmente fora do `if`!

Outro ponto importante de arquitetura: variáveis `const` ou `let` declaradas *dentro* das chaves do `if` morrem no `}`. Se precisar usar um texto calculado depois do `if / else`, declare `let mensagem;` antes ou faça cada ramo executar sua ação completa.

```javascript
// Cenário análogo: validação de capacidade de elevador
const pesoAtualKg = 520;
const capacidadeMaximaKg = 450;

if (pesoAtualKg <= capacidadeMaximaKg) {
  console.log("Portas fechando. Boa viagem!");
} else {
  const excesso = pesoAtualKg - capacidadeMaximaKg;
  console.log(`Alerta de sobrecarga: reduza ${excesso}kg.`);
}
```

## 📝 O que fazer
1. Mantenha `const saldoDisponivel = 320;` e `const valorSaque = 400;`.
2. Escreva um `if (saldoDisponivel >= valorSaque)` que, caso verdadeiro, calcularia o novo saldo e exibiria saque aprovado.
3. No bloco `else`, calcule `const valorFaltante = valorSaque - saldoDisponivel;` e imprima as duas linhas do resultado esperado informando a recusa e quanto faltou.

## 💡 Dica
Jamais coloque um ponto e vírgula logo após os parênteses do `if`, como `if (saldo >= saque); { ... }`! Esse `;` encerra um `if` vazio na hora e faz o bloco `{ ... }` seguinte executar **sempre**, independentemente da condição!

## ✅ Resultado esperado
```text
Status: Saque recusado por saldo insuficiente
Valor faltante: R$ 80.00
```
