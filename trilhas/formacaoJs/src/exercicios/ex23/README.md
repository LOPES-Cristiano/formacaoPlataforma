# Exercício 23 — Operadores Relacionais e Limites de Borda (`>=` vs `>`)

## 🎯 Objetivo
Escrever comparações relacionais exatas em limites de borda (`>=`, `<=`, `>`, `<`) evitando erros *off-by-one* e a armadilha de comparar strings numéricas em ordem alfabética UTF-16.

## 📖 Conceito (Aprenda antes de codar)
Os operadores relacionais (`>`, `<`, `>=`, `<=`) parecem triviais, mas concentram dois tipos clássicos de bugs em sistemas de produção: **erros de limite de borda (*off-by-one*)** e **comparação lexicográfica de strings**.

Um erro de borda ocorre quando a regra de negócio diz *"a partir de 18 anos"* ou *"franquia gratuita de até 23 kg"* e o código usa `>` em vez de `>=` (reprovando quem acabou de completar 18 anos!) ou `>=` em vez de `>` na cobrança de excesso (multando quem levou cravados 23,0 kg!). Sempre pergunte: **o número exato da fronteira entra ou fica de fora?**

Já por baixo dos panos, o algoritmo *Abstract Relational Comparison* do motor V8 reserva uma surpresa: se **ambos os lados forem `string`**, ele **não converte para número**! Ele compara os códigos numéricos dos caracteres UTF-16 um por um da esquerda para a direita (ordem de dicionário). Como o caractere `"1"` (código 49) vem antes de `"2"` (código 50), `"10" > "2"` retorna `false`! Basta que ambos sejam `number` (`10 > 2`) para a comparação matemática funcionar.

```javascript
// Cenário análogo: fronteira de velocidade em radar eletrônico
const velocidadeMedida = 60;
const limiteVia = 60;

console.log("Multado?", velocidadeMedida > limiteVia); // false (60 está dentro do limite!)
console.log("Armadilha UTF-16 ('100' > '20'):", "100" > "20"); // false!
```

## 📝 O que fazer
1. Com `const idadeCandidato = 18;`, `const notaObtida = 70;`, `const notaCorte = 70;` e `const pesoBagagemKg = 23.0;` (`limiteIsentoKg = 23.0`), calcule `maiorDeIdade` (`>= 18`), `aprovadoNoCorte` (`>= notaCorte`) e `pagaExcessoBagagem` (`> limiteIsentoKg`).
2. Demonstre a diferença entre comparar strings e números guardando `"10" > "2"` e `10 > 2`.
3. Imprima as quatro linhas conforme o resultado esperado.

## 💡 Dica
Cuidado com letras maiúsculas e minúsculas ao ordenar strings com `<` ou `>`: na tabela UTF-16, todas as letras maiúsculas (`A` = 65 .. `Z` = 90) vêm antes das minúsculas (`a` = 97), então `"Zebra" < "abacate"` dá `true`! Para ordem alfabética humana, use `a.localeCompare(b)`.

## ✅ Resultado esperado
```text
Maior de idade (18 >= 18): true
Atingiu nota de corte (70 >= 70): true
Paga excesso de bagagem (23 > 23): false
Strings "10" > "2": false | Números 10 > 2: true
```
