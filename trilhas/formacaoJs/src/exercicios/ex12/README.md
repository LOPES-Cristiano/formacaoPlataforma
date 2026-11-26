# Exercício 12 — Conversão Explícita Segura (`Number()`, `parseInt(x, 10)`, `parseFloat()`, `String()`)

## 🎯 Objetivo
Converter textos e números explicitamente, dominando a diferença entre a validação rigorosa de `Number()` e a extração tolerante de prefixos de `parseInt(x, 10)` e `parseFloat()`.

## 📖 Conceito (Aprenda antes de codar)
Em aplicações Web e APIs, dados de formulários HTML, parâmetros de URL (`?pagina=08`) e estilos CSS (`"145.5px"`) chegam sempre como `string`. Confiar na sorte da coerção automática do JS é receita para desastres; por isso fazemos **conversão explícita (*type casting*)**.

Mas qual função escolher? O motor V8 executa algoritmos internos bem diferentes para cada uma:
- **`Number(valor)`** é **tudo ou nada**: analisa a string inteira. Se houver qualquer caractere não numérico (`Number("145.5px")`), falha imediatamente retornando `NaN`. É ideal para validar campos que devem conter exclusivamente números!
- **`parseInt(texto, 10)` e `parseFloat(texto)`** são **extratores de prefixo**: leem caractere por caractere da esquerda para a direita até esbarrar em algo inválido e devolvem o número lido até ali (`parseFloat("145.5px")` devolve `145.5`!). Sempre passe a base decimal `10` no segundo argumento de `parseInt(x, 10)` como boa prática explícita.
- **`String(valor)`** converte de forma segura qualquer tipo (inclusive `null` e `undefined`, nos quais `.toString()` quebraria com `TypeError`!) para texto primitivo.

```javascript
// Cenário análogo: lendo altura de elemento CSS vs entrada estrita
const alturaCss = "72.8vh";
console.log(parseFloat(alturaCss)); // 72.8 (extrai o prefixo numérico)
console.log(Number(alturaCss)); // NaN (rejeita o sufixo "vh")
console.log(parseInt("09", 10)); // 9
```

## 📝 O que fazer
1. Converta `const qtdInput = "08";` para inteiro na base 10 usando `parseInt(qtdInput, 10)` na constante `quantidade`.
2. A partir de `const larguraCss = "145.5px";`, extraia `const larguraNumerica = parseFloat(larguraCss);` e guarde também `const larguraEstrita = Number(larguraCss);` para comparar o comportamento.
3. Converta `const codigoSetor = 404;` para texto com `String(codigoSetor)` em `codigoTexto` e imprima as quatro linhas exatamente como esperado.

## 💡 Dica
Atenção a uma pegadinha sutil de `Number()`: se o usuário enviar uma string vazia `""` ou só espaços `"   "`, `Number("")` retorna `0` (e não `NaN`), enquanto `parseInt("", 10)` retorna `NaN`! Sempre cheque `texto.trim() !== ""` antes de validar campos obrigatórios com `Number()`.

## ✅ Resultado esperado
```text
Quantidade (parseInt): 8
Largura (parseFloat): 145.5
Largura com Number(): NaN
Código como texto: "404" (tipo: string)
```
