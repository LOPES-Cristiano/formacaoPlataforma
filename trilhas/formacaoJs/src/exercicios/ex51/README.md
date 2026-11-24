# Exercício 51 — Destructuring, Spread e Rest

## 🎯 Objetivo
Extrair propriedades de objetos/arrays e combinar estruturas de forma imutável com `...`.

## 📝 O que fazer
Abra o arquivo `exercicio51.js` e complete os `// TODO:`:
- Use destructuring com valores padrão para extrair `nome`, `email` e `plano = "gratuito"` de um objeto `usuario`.
- Crie uma função `atualizarPerfil(usuario, atualizacoes)` que retorne um novo objeto usando spread (`...`) sem mutar o original.
- Crie uma função `somarNotas(aluno, ...notas)` usando rest parameters que retorne um resumo com nome e média.

## ✅ Resultado esperado
```text
Perfil atualizado: { nome: 'Ana', email: 'ana@dev.br', plano: 'pro' }
Original intacto: gratuito
Ana -> Média: 8.50
```
