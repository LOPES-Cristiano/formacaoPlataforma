# Exercício 05 — Tipo `string` — Aspas, Escape e *Template Literals* (`` `${}` ``)

## 🎯 Objetivo
Manipular textos com aspas simples/duplas, sequências de escape (`\"`, `\n`) e construir mensagens dinâmicas limpas usando *Template Literals* com crases e interpolação `${}`.

## 📖 Conceito (Aprenda antes de codar)
No JavaScript, toda `string` é uma sequência **imutável** de unidades de código UTF-16. Você pode delimitá-las com aspas duplas (`"..."`), aspas simples (`'...'`) ou **crases** (`` `...` ``, chamadas de *Template Literals*). Para o motor V8, `"oi" === 'oi'` e `"oi" === `oi`` são todos o exato mesmo tipo primitivo `string`.

Quando precisamos incluir aspas duplas dentro de um texto delimitado por aspas duplas, ou forçar uma quebra de linha, usamos a barra invertida (`\`) como **caractere de escape**: `\"` insere uma aspa literal sem fechar a string, `\\` insere uma barra invertida literal e `\n` pula para a próxima linha.

Já os *Template Literals* (crases `` ` ``) revolucionaram a legibilidade a partir do ES6: qualquer expressão JavaScript válida colocada dentro de `${...}` — variáveis, contas matemáticas ou chamadas de método — é avaliada em tempo real e interpolada diretamente no texto, eliminando o labirinto de sinais `+` e espaços esquecidos.

```javascript
// Cenário análogo: alerta de monitoramento de banco de dados
const aviso = "Regra #1: \"Nunca exponha senhas em logs!\"";
const conexoes = 14;
const capacidadeMax = 20;

const statusPool = `Pool ativo: ${conexoes}/${capacidadeMax} (livres: ${capacidadeMax - conexoes})`;
console.log(aviso);
console.log(statusPool);
```

## 📝 O que fazer
1. Declare `const servico = "API Pagamentos";`, `const porta = 3000;` e `const tempoRespostaMs = 42;`.
2. Declare `const citacao` usando aspas duplas externas e escape `\"` interno para guardar exatamente: `O guia diz: "Prefira crases para interpolar!"`.
3. Declare `const resumoServidor` usando *Template Literal* (crases) para produzir `Serviço API Pagamentos ativo na porta 3000 (limite SLA: 84ms)`, calculando `tempoRespostaMs * 2` dentro do próprio `${...}`, e imprima `citacao` seguido de `resumoServidor`.

## 💡 Dica
O placeholder `${...}` **só funciona dentro de crases (`` ` ``)**! Um erro clássico de iniciantes é escrever `"Porta: ${porta}"` com aspas duplas ou simples — o JavaScript imprimirá literalmente os caracteres `${porta}` sem avaliar a variável.

## ✅ Resultado esperado
```text
O guia diz: "Prefira crases para interpolar!"
Serviço API Pagamentos ativo na porta 3000 (limite SLA: 84ms)
```
