# Exercício 31 — `switch / case` Estrito e Prevenção de *Fall-Through*

## 🎯 Objetivo
Roteamento limpo de valores discretos com `switch / case`, compreendendo a comparação estrita (`===`) interna e o controle intencional vs acidental de *fall-through* com `break`.

## 📖 Conceito (Aprenda antes de codar)
Quando precisamos comparar **uma mesma variável contra vários valores exatos e discretos** (como códigos HTTP `200`, `401`, `429`, dias da semana ou tipos de eventos), o `switch` organiza a tabela de despacho visualmente melhor que vários `if (x === ...)` repetidos.

Dois detalhes internos do motor V8 que todo dev precisa saber sobre `switch`:
1. **Comparação Estrita (`===`)**: o `switch` avalia a expressão do topo uma única vez e compara cada `case` usando `===` (sem coerção!). Portanto, `switch ("200")` **não entra** em `case 200:`.
2. **Efeito Cascata (*Fall-Through*)**: os rótulos `case` funcionam como marcadores de salto (*labels* herdados da linguagem C). Assim que um `case` bate, o motor executa **todas as linhas abaixo dele — inclusive invadindo os próximos `case`! — até encontrar um `break` (ou `return`)**! Esquecer um `break` sobrescreve o resultado; porém, empilhar dois `case` vazios de propósito (`case "SAB": case "DOM":`) é uma técnica limpa e idiomática para agrupar valores equivalentes!

```javascript
// Cenário análogo: agrupando moedas sem taxa e separando as demais com break
const moeda = "EUR";
let tarifaCambio;
switch (moeda) {
  case "BRL":
    tarifaCambio = "Isento";
    break;
  case "USD":
  case "EUR": // Agrupamento intencional!
    tarifaCambio = "IOF comercial padrão";
    break;
  default:
    tarifaCambio = "Cotação sob consulta";
}
console.log(tarifaCambio);
```

## 📝 O que fazer
1. Mantenha `const codigoHttp = 429;` e `const diaSemana = "DOM";`.
2. Monte um `switch (codigoHttp)` com `break` em todos os ramos: `200` (`"Sucesso OK"`), `401` (`"Não autorizado"`), `429` (`"Muitas requisições (Rate Limit)"`), `500` (`"Erro interno do servidor"`) e `default` (`"Código desconhecido"`).
3. Monte um segundo `switch (diaSemana)` agrupando intencionalmente `case "SAB":` e `case "DOM":` para definir `regimeAtendimento = "Plantão de fim de semana"` (com `break`!) e `default` para `"Expediente comercial"`, imprimindo ambas as respostas.

## 💡 Dica
Se você precisar declarar variáveis `const` ou `let` dentro de um `case`, envolva o corpo daquele `case` com chaves `case 200: { const msg = ...; break; }`! Sem chaves, todo o `switch` compartilha um único bloco léxico e repetir um nome em outro `case` dá `SyntaxError`.

## ✅ Resultado esperado
```text
HTTP 429: Muitas requisições (Rate Limit)
Atendimento (DOM): Plantão de fim de semana
```
