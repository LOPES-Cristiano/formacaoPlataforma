# Exercício 55 — try/catch e Custom Errors

## 🎯 Objetivo
Criar hierarquia de erros personalizados estendendo `Error` e tratá-los com precisão.

## 📝 O que fazer
Abra o arquivo `exercicio55.js` e complete os `// TODO:`:
- Crie a classe `ValidacaoError extends Error` que receba `campo` e `mensagem`, definindo `this.name = "ValidacaoError"`.
- Implemente `cadastrarUsuario({ nome, idade })` lançando `ValidacaoError` se o nome estiver vazio ou idade < 18.
- Use `try/catch` com `instanceof ValidacaoError` para diferenciar erros de validação de erros inesperados.

## ✅ Resultado esperado
```text
Usuário cadastrado: { nome: 'Lucas', idade: 25 }
[ValidacaoError] Campo 'idade': Usuário deve ser maior de 18 anos.
```
