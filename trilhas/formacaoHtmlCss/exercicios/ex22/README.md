# Exercício 22 — Tabela Responsiva

## 🎯 Objetivo
Apresentar dados tabulares com leitura limpa (`zebra striping`, alinhamento numérico) e rolagem horizontal segura.

## 📝 O que fazer
- Crie uma tabela semântica (`<thead>`, `<tbody>`, `<th scope="col">`) listando 5 pedidos com ID, Cliente, Data, Valor e Status.
- Envolva a tabela em `.table-responsive` com `overflow-x: auto` para não quebrar em telas pequenas.
- Aplique `nth-child(even)` para linhas alternadas, destaque no `:hover` e alinhamento à direita na coluna de valores.

## ✅ Resultado esperado
Tabela limpa, alinhada e navegável sem quebrar o layout no mobile.
