# Exercício 80 — `async / await` Limpo com Tratamento de Falhas (`try/catch`)

## 🎯 Objetivo
Escrever fluxos assíncronos sequenciais legíveis usando funções `async`, `await` e blocos `try / catch` estruturados.

## 📖 Conceito (Aprenda antes de codar)
As palavras-chave **`async`** e **`await`** são um açúcar sintático elegante construído sobre Promises: toda função marcada com `async` retorna automaticamente uma `Promise`, e a expressão `await promessa` pausa **apenas aquela função assíncrona** (liberando o Event Loop para outras tarefas!) até a Promise resolver seu valor.

A maior vantagem prática do `async / await` aparece quando etapas dependem de variáveis anteriores e quando tratamos erros: em vez de aninhar vários `.then()` e `.catch()`, usamos o mesmo `try / catch / finally` natural do código síncrono!

```js
async function carregarPerfil(token) {
  try {
    const sessao = await validarToken(token);
    const dados = await buscarDadosUsuario(sessao.id);
    return dados;
  } catch (erro) {
    console.log("Falha no acesso:", erro.message);
  }
}
```

## 📝 O que fazer
1. Mantenha (ou complete) as funções assíncronas simuladas `validarToken(token)` e `buscarRelatorio(perfil)` fornecidas.
2. Implemente `async function acessarRelatorio(token)` usando `try / catch`: aguarde `const sessao = await validarToken(token)`, depois `const conteudo = await buscarRelatorio(sessao.perfil)` e imprima `[ACESSO OK] <sessao.usuario> -> <conteudo>`; no `catch (erro)`, imprima `[ACESSO NEGADO] <erro.message>`.
3. Crie uma função `async function executar()` que chame sequencialmente `await acessarRelatorio("tok_admin")`, `await acessarRelatorio("tok_visitante")` e `await acessarRelatorio("tok_invalido")`, e invoque `executar()`.

## 💡 Dica
Em projetos CommonJS (onde o `package.json` não tem `"type": "module"`), o `await` não deve ser usado solto no topo do arquivo: envolva a orquestração em uma `async function executar() { ... }` e chame `executar()` no final!

## ✅ Resultado esperado
```text
[ACESSO OK] Renato -> Balanco Financeiro Anual
[ACESSO NEGADO] Permissao insuficiente para este perfil
[ACESSO NEGADO] Token expirado ou invalido
```
