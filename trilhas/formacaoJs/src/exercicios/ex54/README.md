# Exercício 54 — Promises e async/await

## 🎯 Objetivo
Controlar operações assíncronas sequenciais e paralelas com `Promise`, `async/await` e `Promise.all`.

## 📝 O que fazer
Abra o arquivo `exercicio54.js` e complete os `// TODO:`:
- Crie uma função `esperar(ms)` que retorne uma `Promise` resolvida após `ms` milissegundos.
- Simule duas funções assíncronas `buscarUsuario(id)` e `buscarPedidos(id)` usando `esperar`.
- Carregue usuário e pedidos em paralelo com `Promise.all` dentro de uma função `async main()` e exiba o tempo total aproximado.

## ✅ Resultado esperado
```text
Usuário: Ana (id: 1)
Pedidos encontrados: 2
Carregamento paralelo concluído!
```
