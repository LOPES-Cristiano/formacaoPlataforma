# Exercício 75 — Serialização `JSON.stringify` / `JSON.parse` Seguro com Fallback

## 🎯 Objetivo
Desserializar strings JSON potencialmente corrompidas sem derrubar a aplicação e filtrar campos sensíveis na serialização com `JSON.stringify`.

## 📖 Conceito (Aprenda antes de codar)
O formato **JSON (*JavaScript Object Notation*)** é a língua franca entre APIs HTTP, filas de mensagens e arquivos de configuração. Usamos `JSON.parse(texto)` para transformar texto em estrutura JS e `JSON.stringify(objeto, replacer, espacos)` para converter valores em texto.

Há dois cuidados vitais em produção:
1. `JSON.parse` **lança `SyntaxError`** ao menor sinal de JSON malformado (chaves sem aspas duplas, vírgula sobrando no fim ou string truncada). Sempre encapsule entradas externas num helper seguro com `try/catch` e *fallback*!
2. `JSON.stringify` aceita no 2º parâmetro uma **lista de chaves permitidas** (ex.: `["id", "usuario", "perfil"]`) ou uma função *replacer*, evitando vazar segredos como `senhaHash` ou `tokenInterno` nos logs!

```js
function lerJsonSeguro(bruto, padrao) {
  try {
    return JSON.parse(bruto);
  } catch {
    return padrao;
  }
}
```

## 📝 O que fazer
1. Implemente `parseJsonSeguro(texto, fallback)` usando `try / catch`: se `JSON.parse(texto)` funcionar, retorne `{ ok: true, dados }`; se falhar, retorne `{ ok: false, dados: fallback }`.
2. Teste `parseJsonSeguro` primeiro com `jsonValido` e depois com `jsonCorrompido`, passando `configPadrao` como fallback em ambos.
3. Imprima `Leitura 1 (ok=true): tema=escuro, limite=25` e `Leitura 2 (ok=false): tema=claro, limite=10`.
4. Serialize `contaUsuario` com `JSON.stringify(contaUsuario, ["id", "nome", "perfil"])` (omitindo `senhaHash` e `tokenSecreto`) e imprima `JSON publico: <stringGerada>`.

## 💡 Dica
Lembre-se do que o `JSON.stringify` ignora ou transforma silenciosamente: propriedades com valor `undefined`, funções e `Symbol` são **omitidas** de objetos; objetos `Date` viram strings ISO-8601; e `BigInt` dispara `TypeError` se não for convertido antes!

## ✅ Resultado esperado
```text
Leitura 1 (ok=true): tema=escuro, limite=25
Leitura 2 (ok=false): tema=claro, limite=10
JSON publico: {"id":77,"nome":"Helena","perfil":"EDITOR"}
```
