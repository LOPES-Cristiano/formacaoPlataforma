# Exercício 03 — Pegadinha Clássica de Deploy (Caça-Bug): 127.0.0.1 vs 0.0.0.0 Dentro do Container

## 🎯 Objetivo
Diagnosticar e corrigir o bug número 1 de quem empacota sua primeira API em um container: escutar em `127.0.0.1` (`localhost`) em vez de `0.0.0.0`.

## 📖 Conceito (Aprenda antes de codar)
Na sua máquina de desenvolvimento, rodar a API em `127.0.0.1:3000` funciona porque navegador e servidor estão na mesma interface *loopback*.
Porém, **cada container tem sua própria interface de rede isolada**!
- Se o app dentro do container faz bind em `127.0.0.1` (ou `"localhost"`), ele aceita conexões **apenas de dentro do próprio container** — o tráfego externo (`docker run -p 3000:3000` ou Load Balancer) bate na porta e falha com *Connection Reset / Empty Reply*!
- Para aceitar conexões vindas de fora do container, o servidor precisa escutar em **`0.0.0.0`** (todas as interfaces de rede disponíveis).

## 📝 O que fazer
Abra o arquivo `exercicio03.js` e corrija os `// TODO:` (Caça-Bug):
1. Em `configurarServidor(porta, emContainer)`, troque o host fixo `"127.0.0.1"` para usar `"0.0.0.0"` quando `emContainer === true` e `"127.0.0.1"` quando `emContainer === false`.
2. Complete `aceitaTrafegoExterno(config)` retornando `true` somente quando `config.host === "0.0.0.0"`.

## 💡 Dica
Use operador ternário: `const host = emContainer ? "0.0.0.0" : "127.0.0.1";`.

## ✅ Resultado esperado
```text
Dev local -> 127.0.0.1:3000 | externo=false
Container Docker -> 0.0.0.0:3000 | externo=true
```
