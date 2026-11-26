# Exercício 09 — Operadores Aritméticos (`+`, `-`, `*`, `/`, `%`, `**`) e Precedência

## 🎯 Objetivo
Aplicar os seis operadores aritméticos fundamentais do JavaScript — incluindo resto da divisão (`%`) e exponenciação (`**`) — controlando a precedência com parênteses `()`.

## 📖 Conceito (Aprenda antes de codar)
Quando uma linha contém vários cálculos, o motor JS não avalia simplesmente da esquerda para a direita: ele obedece a uma **tabela estrita de precedência matemática**. Parênteses `()` têm a maior prioridade absoluta; em seguida vem a exponenciação `**`; depois multiplicação `*`, divisão `/` e resto `%` (empatados, lidos da esquerda para a direita); e por último soma `+` e subtração `-`.

Um dos bugs lógicos mais comuns em provas e sistemas reais acontece ao calcular médias sem parênteses: escrever `nota1 + nota2 / 2` divide **apenas** `nota2` por 2 antes de somar `nota1`! Envolver a soma em `(nota1 + nota2) / 2` força o motor a resolver a adição primeiro.

O operador de **resto (`%`)** devolve o que sobra de uma divisão inteira (por exemplo, `135 % 60` devolve `15` segundos restantes após formar minutos de 60s, além de ser perfeito para testar paridade com `n % 2 === 0`). Já `**` calcula potências diretamente (`2 ** 8 === 256`), dispensando `Math.pow`.

```javascript
// Cenário análogo: convertendo horas totais em dias + horas restantes
const totalHoras = 53;
const horasRestantes = totalHoras % 24; // 5
const diasCompletos = (totalHoras - horasRestantes) / 24; // 2

console.log(`${diasCompletos} dias e ${horasRestantes}h`);
console.log("Combinações de 4 bits:", 2 ** 4); // 16
```

## 📝 O que fazer
1. A partir de `const totalSegundos = 135;`, calcule `const segundosRestantes = totalSegundos % 60;` e `const minutosCompletos = (totalSegundos - segundosRestantes) / 60;`.
2. A partir de `const nota1 = 7;` e `const nota2 = 9;`, calcule `const mediaCorreta = (nota1 + nota2) / 2;` usando parênteses.
3. Calcule `const combinacoesByte = 2 ** 8;` e imprima os quatro resultados exatamente como no resultado esperado.

## 💡 Dica
Em JavaScript, `/` realiza divisão real de ponto flutuante (não divisão inteira truncada como em C/Java): `135 / 60` produz `2.25`! Subtrair o resto antes de dividir (`(total - resto) / 60`) garante uma divisão inteira exata usando apenas aritmética pura.

## ✅ Resultado esperado
```text
Minutos completos: 2
Segundos restantes: 15
Média correta: 8
Combinações (2^8): 256
```
