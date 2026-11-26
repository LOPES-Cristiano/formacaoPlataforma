# Exercício 74 — Criando Classes de Erro de Domínio (`class ValidacaoError extends Error`)

## 🎯 Objetivo
Modelar classes de exceção especializadas herdando de `Error` e diferenciá-las com segurança usando `instanceof` no bloco `catch`.

## 📖 Conceito (Aprenda antes de codar)
Em APIs profissionais, nem todo erro merece a mesma reação: um campo obrigatório vazio deve virar um erro HTTP `400` (validação de entrada), enquanto falta de estoque num SKU válido representa um conflito de negócio `409`. Testar mensagens de texto com `erro.message.includes("...")` é frágil e quebra assim que alguém edita uma frase!

A solução limpa é criar **classes de erro de domínio** estendendo a classe nativa `Error` (`class ValidacaoError extends Error`). No `constructor`, repassamos a mensagem para `super(mensagem)`, ajustamos `this.name` com o nome da subclasse e anexamos metadados estruturados (`this.campo`, `this.statusHttp`). No `catch`, usamos `erro instanceof ValidacaoError` para tratar cada família de falha com precisão cirúrgica.

```js
class ValidacaoError extends Error {
  constructor(campo, mensagem) {
    super(mensagem);
    this.name = "ValidacaoError";
    this.campo = campo;
  }
}
```

## 📝 O que fazer
1. Complete `ValidacaoError extends Error` recebendo `(campo, mensagem)`, chamando `super(mensagem)` e definindo `this.name = "ValidacaoError"`, `this.campo = campo` e `this.statusHttp = 400`.
2. Crie `ConflitoEstoqueError extends Error` recebendo `(sku, disponivel, solicitado)`, chamando `super(`Estoque insuficiente para ${sku} (${disponivel}/${solicitado})`)` e definindo `this.name = "ConflitoEstoqueError"` e `this.statusHttp = 409`.
3. Implemente `reservarPedido({ sku, qtd }, disponivel)`: se `!sku || sku.trim() === ""`, lance `ValidacaoError("sku", "SKU obrigatorio")`; se `!Number.isInteger(qtd) || qtd <= 0`, lance `ValidacaoError("qtd", "Quantidade invalida")`; se `qtd > disponivel`, lance `ConflitoEstoqueError(sku, disponivel, qtd)`; senão retorne `Reserva OK: <qtd>x <sku>`.
4. Processe `tentativas` com `try/catch`: para `ValidacaoError`, imprima `[400 Validacao:<campo>] <message>`; para `ConflitoEstoqueError`, imprima `[409 Conflito] <message>`; no sucesso, imprima `[200 Sucesso] <retorno>`.

## 💡 Dica
Ao herdar de `Error`, chamar `super(mensagem)` na primeira linha do `constructor` é obrigatório antes de acessar `this`! Definir `this.name = this.constructor.name` (ou o nome literal da classe) faz com que logs e stack traces exibam `ValidacaoError:` em vez do genérico `Error:`.

## ✅ Resultado esperado
```text
[400 Validacao:sku] SKU obrigatorio
[400 Validacao:qtd] Quantidade invalida
[409 Conflito] Estoque insuficiente para NOTE-01 (5/8)
[200 Sucesso] Reserva OK: 3x NOTE-01
```
