# Exercício 11 — Métodos Essenciais de `string` (`trim`, `toUpperCase`, `includes`, `slice`, `replaceAll`)

## 🎯 Objetivo
Higienizar, inspecionar, fatiar e padronizar textos usando métodos nativos de `string`, respeitando a imutabilidade dos tipos primitivos.

## 📖 Conceito (Aprenda antes de codar)
Entradas digitadas por usuários em formulários raramente chegam limpas: vêm com espaços acidentais nas pontas, letras minúsculas misturadas ou separadores inconsistentes. Os métodos do protótipo `String` permitem montar verdadeiras linhas de montagem de higienização:
- `trim()`: remove espaços em branco, quebras de linha e tabulações do início e do fim.
- `replaceAll(alvo, novo)`: substitui **todas** as ocorrências de um trecho (diferente de `replace("a", "b")`, que sem regex troca apenas a primeira!).
- `toUpperCase()` / `toLowerCase()`: padroniza a caixa das letras.
- `slice(inicio, fim)`: extrai uma fatia do índice `inicio` (inclusivo) até `fim` (**exclusivo**).
- `includes(trecho)`: devolve `true` ou `false` indicando se o trecho existe (*case-sensitive*).

**Como funciona por baixo dos panos?** Lembre-se de que toda `string` em JS é **100% imutável**! Chamar `entrada.trim()` sem guardar o retorno em uma variável não altera `entrada` na memória — cada método aloca e devolve uma **nova string**, permitindo encadear chamadas como `entrada.trim().toUpperCase()`.

```javascript
// Cenário análogo: normalizando código de voo digitado pelo passageiro
const digitado = "  latam_la3090  ";
const codigoVoo = digitado.trim().replaceAll("_", "-").toUpperCase(); // "LATAM-LA3090"

console.log("Companhia:", codigoVoo.slice(0, 5)); // "LATAM"
console.log("Voo LA?", codigoVoo.includes("LA30")); // true
```

## 📝 O que fazer
1. A partir de `const entradaBruta = "   cupom_vip_2026_ativo   ";`, crie `const codigoLimpo` encadeando `.trim()`, `.replaceAll("_", "-")` e `.toUpperCase()`.
2. Extraia apenas o ano `"2026"` de `codigoLimpo` usando `codigoLimpo.slice(10, 14)` na constante `anoCupom`.
3. Verifique se `codigoLimpo` contém `"VIP"` usando `.includes("VIP")` na constante `ehVip` e imprima as três linhas do resultado esperado.

## 💡 Dica
Dois erros clássicos: (1) escrever `entradaBruta.trim();` solto achando que modificou a variável original — sempre atribua o retorno (`const limpo = ...`)! (2) usar `.replace("_", "-")` em vez de `.replaceAll("_", "-")`, deixando os demais sublinhados intactos.

## ✅ Resultado esperado
```text
Código higienizado: CUPOM-VIP-2026-ATIVO
Ano extraído: 2026
É categoria VIP? true
```
