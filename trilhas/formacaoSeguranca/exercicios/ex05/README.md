# Exercício 05 — Pegadinha #2 de AppSec (Caça-Bug): Vazamento de Stack Trace e Enumeração de Usuários no Login

## 🎯 Objetivo
Corrigir duas falhas clássicas de exposição de informação em APIs: **Enumeração de Usuários** em mensagens de login e vazamento de **detalhes internos / Stack Trace** em erros `500`.

## 📖 Conceito (Aprenda antes de codar)
Mensagens de erro "prestativas demais" ajudam invasores a mapear seu sistema:
1. **Enumeração de Usuários**: se `/login` responde `"E-mail nao cadastrado"` para um caso e `"Senha incorreta"` para outro, um atacante testa uma lista de 100 mil e-mails e descobre todos os seus clientes! A resposta pública para **qualquer** falha de login deve ser idêntica: `"Credenciais invalidas"` (`401`).
2. **Vazamento de Stack Trace**: devolver `erro.stack` ou `erro.message` do banco ao navegador revela nomes de tabelas, versões de bibliotecas e caminhos de arquivos do servidor. Grave o erro detalhado **apenas no log interno** e retorne `"Erro interno do servidor"` (`500`) ao cliente!

## 📝 O que fazer
Abra o arquivo `exercicio05.js` e corrija os bugs (`// TODO:`):
1. Em `responderFalhaLogin(emailExiste)`, retorne sempre `{ status: 401, mensagemPublica: "Credenciais invalidas" }`, sem revelar se o e-mail existe ou não.
2. Em `tratarErroInesperado(erro)`, retorne `{ respostaCliente: { status: 500, mensagemPublica: "Erro interno do servidor" }, logInterno: erro.stack || erro.message }`.

## 💡 Dica
Confira que `respostaCliente` nunca contenha `erro.message` nem `erro.stack`.

## ✅ Resultado esperado
```text
Login email inexistente -> 401 Credenciais invalidas
Login senha errada -> 401 Credenciais invalidas
Cliente recebe: 500 Erro interno do servidor | Stack restrito ao log interno: true
```
