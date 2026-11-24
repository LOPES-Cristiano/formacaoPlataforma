# Exercício 58 — Validador de Schema Simples

## 🎯 Objetivo
Construir um mini-validador declarativo de objetos inspirado em bibliotecas como Zod.

## 📝 O que fazer
Abra o arquivo `exercicio58.js` e complete os `// TODO:`:
- Implemente `validar(dados, schema)` onde cada chave do schema define `{ tipo, obrigatorio, min, max }`.
- Retorne `{ valido: boolean, erros: string[] }` acumulando todos os erros encontrados (sem parar no primeiro).
- Teste com um payload válido e outro com múltiplos erros (tipo incorreto, campo obrigatório ausente, abaixo do mínimo).

## ✅ Resultado esperado
```text
Payload 1 -> { valido: true, erros: [] }
Payload 2 -> {
  valido: false,
  erros: [
    "Campo 'nome' é obrigatório",
    "Campo 'idade' deve ser no mínimo 18"
  ]
}
```
