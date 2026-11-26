# Exercício 01 — Primeiro Contato, `console.log` e Anatomia de Instruções

## 🎯 Objetivo
Compreender como o motor do Node.js lê e executa instruções sequenciais de cima para baixo e exibir mensagens estruturadas na saída padrão com `console.log`.

## 📖 Conceito (Aprenda antes de codar)
Quando você executa um arquivo `.js` com o comando `node`, o motor **V8** (o mesmo motor em C++ que equipa o Google Chrome) entra em ação. Primeiro, ele faz o *parsing* do texto do seu código, transformando caracteres em uma árvore sintática (*AST — Abstract Syntax Tree*) para validar se a gramática está correta. Em seguida, ele executa cada **instrução** (*statement*) em ordem estrita, de cima para baixo, em uma única *thread* principal.

A função `console.log()` é a ponte mais direta entre o seu programa e o mundo externo no terminal: ela recebe um ou mais valores, formata-os como texto e os envia para o fluxo de saída padrão do sistema operacional (`process.stdout`), inserindo automaticamente uma quebra de linha (`\n`) ao final de cada chamada.

Embora o JavaScript possua um mecanismo chamado *ASI* (*Automatic Semicolon Insertion*), que tenta adivinhar onde cada instrução termina caso você omita o ponto e vírgula (`;`), encerrar instruções explicitamente com `;` evita ambiguidades perigosas quando linhas seguintes começam com `(` ou `[`.

```javascript
// Cenário análogo: painel de inicialização de uma sonda espacial
console.log("[TELEMETRIA] Conectando antena principal...");
console.log("Estação base: Alcântara");
console.log("Sinal estabilizado com sucesso!");
```

## 📝 O que fazer
1. No arquivo `exercicio01.js`, escreva a primeira instrução `console.log` imprimindo exatamente `"[BOOT] Motor JavaScript V8 iniciado"`.
2. Na linha seguinte, escreva uma segunda instrução `console.log` imprimindo exatamente `"Ambiente: Node.js"`.
3. Por fim, escreva uma terceira instrução `console.log` imprimindo exatamente `"Status: Pronto para executar instruções!"`, encerrando todas as linhas com `;`.

## 💡 Dica
Respeite maiúsculas, minúsculas, acentos e espaços dentro das aspas — em programação e testes automatizados, `"Node.js"` e `"node.js"` são textos diferentes. Nunca escreva `Console.log` com `C` maiúsculo: o JavaScript é *case-sensitive* e lançará `ReferenceError: Console is not defined`.

## ✅ Resultado esperado
```text
[BOOT] Motor JavaScript V8 iniciado
Ambiente: Node.js
Status: Pronto para executar instruções!
```
